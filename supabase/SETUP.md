# Supabase Setup Instructions

Follow these steps to set up Supabase for the Smart Bookmark App.

## 1. Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign in or create an account
3. Click "New Project"
4. Fill in the project details:
   - Name: `smart-bookmark-app` (or any name you prefer)
   - Database Password: Create a strong password (save it!)
   - Region: Choose the closest region to you
5. Click "Create new project" and wait for it to initialize (~2 minutes)

## 2. Get Your API Keys

1. In your Supabase project dashboard, go to **Settings** > **API**
2. Copy the following values:
   - **Project URL** (e.g., `https://xxxxxxxxxxxxx.supabase.co`)
   - **anon public** key (this is the `NEXT_PUBLIC_SUPABASE_ANON_KEY`)

## 3. Configure Environment Variables

1. In your project root, create a `.env.local` file
2. Add the following:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

Replace the values with your actual Supabase project URL and anon key.

## 4. Run the Database Schema

1. In your Supabase dashboard, go to **SQL Editor**
2. Click "New query"
3. Copy the entire contents of `supabase/schema.sql` from this project
4. Paste it into the SQL editor
5. Click "Run" or press `Ctrl/Cmd + Enter`
6. You should see "Success. No rows returned" message

This will create:
- The `bookmarks` table
- Indexes for performance
- Row Level Security (RLS) policies
- Enable Realtime

## 5. Enable Realtime (Verify)

1. Go to **Database** > **Replication**
2. Find the `bookmarks` table in the list
3. Make sure the toggle is **ON** (enabled)
4. If not enabled, click the toggle to enable it

## 6. Set Up Google OAuth

1. Go to **Authentication** > **Providers**
2. Find **Google** in the list and click on it
3. Enable Google provider by toggling it ON

### Get Google OAuth Credentials:

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Go to **APIs & Services** > **Credentials**
4. Click **Create Credentials** > **OAuth client ID**
5. Configure the OAuth consent screen if prompted:
   - User Type: External
   - App name: Smart Bookmark App
   - User support email: your email
   - Developer contact: your email
6. Create OAuth client ID:
   - Application type: **Web application**
   - Name: Smart Bookmark App
   - Authorized JavaScript origins:
     - `http://localhost:3000` (for development)
     - `https://your-vercel-domain.vercel.app` (for production)
   - Authorized redirect URIs:
     - `https://your-supabase-project.supabase.co/auth/v1/callback`
7. Copy the **Client ID** and **Client Secret**

### Add Google Credentials to Supabase:

1. Back in Supabase **Authentication** > **Providers** > **Google**
2. Paste your Google **Client ID**
3. Paste your Google **Client Secret**
4. Click **Save**

## 7. Configure Site URL

1. Go to **Authentication** > **URL Configuration**
2. Set the following:
   - **Site URL**: `http://localhost:3000` (for development)
   - **Redirect URLs**: Add:
     - `http://localhost:3000/**`
     - `https://your-vercel-domain.vercel.app/**` (for production)

## 8. Verify Setup

Run these verification queries in the SQL Editor:

```sql
-- Check if table exists
SELECT * FROM bookmarks;

-- Check if RLS is enabled
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public' 
AND tablename = 'bookmarks';

-- Check policies
SELECT policyname, permissive, roles, cmd 
FROM pg_policies 
WHERE tablename = 'bookmarks';
```

## Done! 🎉

Your Supabase backend is now fully configured. You can now run the Next.js app locally:

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` and test the Google login!
