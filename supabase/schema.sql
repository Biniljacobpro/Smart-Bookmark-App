-- =====================================================
-- Smart Bookmark App - Database Schema & RLS Policies
-- =====================================================
-- Run this SQL in your Supabase SQL Editor

-- 1. Create the bookmarks table
-- =====================================================
CREATE TABLE IF NOT EXISTS public.bookmarks (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    url TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create indexes for better performance
-- =====================================================
CREATE INDEX IF NOT EXISTS bookmarks_user_id_idx ON public.bookmarks(user_id);
CREATE INDEX IF NOT EXISTS bookmarks_created_at_idx ON public.bookmarks(created_at DESC);

-- 3. Enable Row Level Security (RLS)
-- =====================================================
ALTER TABLE public.bookmarks ENABLE ROW LEVEL SECURITY;

-- 4. Drop existing policies if any (for clean setup)
-- =====================================================
DROP POLICY IF EXISTS "Users can view their own bookmarks" ON public.bookmarks;
DROP POLICY IF EXISTS "Users can insert their own bookmarks" ON public.bookmarks;
DROP POLICY IF EXISTS "Users can delete their own bookmarks" ON public.bookmarks;

-- 5. Create RLS Policies
-- =====================================================

-- Allow users to SELECT only their own bookmarks
CREATE POLICY "Users can view their own bookmarks"
    ON public.bookmarks
    FOR SELECT
    USING (auth.uid() = user_id);

-- Allow users to INSERT only their own bookmarks
CREATE POLICY "Users can insert their own bookmarks"
    ON public.bookmarks
    FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- Allow users to DELETE only their own bookmarks
CREATE POLICY "Users can delete their own bookmarks"
    ON public.bookmarks
    FOR DELETE
    USING (auth.uid() = user_id);

-- 6. Enable Realtime for the bookmarks table
-- =====================================================
-- Go to Supabase Dashboard > Database > Replication
-- Or run this SQL (if you have permission):
ALTER PUBLICATION supabase_realtime ADD TABLE public.bookmarks;

-- =====================================================
-- Verification Queries (Optional - for testing)
-- =====================================================

-- Check if table exists
SELECT EXISTS (
    SELECT FROM information_schema.tables 
    WHERE table_schema = 'public' 
    AND table_name = 'bookmarks'
);

-- Check if RLS is enabled
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public' 
AND tablename = 'bookmarks';

-- Check policies
SELECT policyname, permissive, roles, cmd, qual 
FROM pg_policies 
WHERE tablename = 'bookmarks';
