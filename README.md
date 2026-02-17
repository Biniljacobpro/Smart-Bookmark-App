# Smart Bookmark App 🔖

A modern, production-ready bookmark management application with real-time synchronization across multiple tabs/devices. Built as a micro-challenge project to demonstrate full-stack development skills with Next.js, Supabase, and TypeScript.

## ✨ Features

- 🔐 **Google OAuth Authentication** - Secure login with Google (no password management needed)
- 📊 **Real-time Sync** - Changes instantly appear across all open tabs
- 🎨 **Dark Mode UI** - Clean, modern interface with Tailwind CSS
- 🔒 **Row Level Security** - Database-level security ensuring users only see their own bookmarks
- ⚡ **Server & Client Components** - Optimized performance with Next.js 14 App Router
- 🚀 **Production Ready** - Fully deployable to Vercel with proper error handling

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **Backend**: Supabase
  - Authentication (Google OAuth)
  - PostgreSQL Database
  - Row Level Security (RLS)
  - Realtime subscriptions
- **Deployment**: Vercel-ready

## 📁 Project Structure

```
smart-bookmark-app/
├── app/
│   ├── auth/
│   │   └── callback/
│   │       └── route.ts          # OAuth callback handler
│   ├── dashboard/
│   │   ├── page.tsx              # Server component (protected route)
│   │   └── DashboardClient.tsx   # Client component with realtime
│   ├── login/
│   │   └── page.tsx              # Login page with Google OAuth
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Home page (redirect logic)
│   └── globals.css               # Global styles
├── components/
│   ├── BookmarkForm.tsx          # Add bookmark form
│   ├── BookmarkList.tsx          # List with realtime subscriptions
│   └── BookmarkItem.tsx          # Individual bookmark card
├── lib/
│   ├── supabaseBrowser.ts        # Browser client
│   ├── supabaseServer.ts         # Server client
│   └── types.ts                  # TypeScript interfaces
├── supabase/
│   ├── schema.sql                # Database schema + RLS policies
│   └── SETUP.md                  # Detailed Supabase setup guide
├── .env.local.example            # Environment variables template
├── .gitignore
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- A Supabase account ([supabase.com](https://supabase.com))
- A Google Cloud account (for OAuth)

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd smart-bookmark-app
npm install
```

### 2. Set Up Supabase

Follow the detailed guide in `supabase/SETUP.md`. Quick overview:

1. Create a new Supabase project
2. Run the SQL schema from `supabase/schema.sql` in the SQL Editor
3. Enable Google OAuth provider in Authentication settings
4. Configure Google Cloud OAuth credentials
5. Enable Realtime replication for the `bookmarks` table

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

Get these values from your Supabase project dashboard under **Settings** > **API**.

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Test the App

1. Click "Continue with Google" to sign in
2. Add bookmarks using the form
3. Open the app in a second tab
4. Add or delete a bookmark in one tab → it appears/disappears instantly in the other! 🎉

## 🌐 Deployment to Vercel

### Option 1: Deploy via Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
6. Click "Deploy"

### Option 2: Deploy via CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variables when prompted
# Then deploy to production
vercel --prod
```

### Post-Deployment Steps

1. **Update Supabase Redirect URLs**:
   - Go to your Supabase dashboard
   - Navigate to **Authentication** > **URL Configuration**
   - Add your Vercel URL to redirect URLs: `https://your-app.vercel.app/**`

2. **Update Google OAuth Redirect URIs**:
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Navigate to **APIs & Services** > **Credentials**
   - Edit your OAuth 2.0 Client ID
   - Add to Authorized redirect URIs:
     - `https://your-supabase-project.supabase.co/auth/v1/callback`
   - Add to Authorized JavaScript origins:
     - `https://your-app.vercel.app`

## 🔍 Key Features Explained

### Authentication Flow

1. User clicks "Continue with Google" on login page
2. Redirected to Google OAuth consent screen
3. After approval, redirected to `/auth/callback`
4. Session is established and user redirected to `/dashboard`
5. Protected routes check for session; redirect to login if not authenticated

### Real-time Synchronization

The app uses Supabase Realtime to listen for database changes:

```typescript
supabase
  .channel('bookmarks_changes')
  .on('postgres_changes', { event: '*', schema: 'public', table: 'bookmarks' }, 
    (payload) => {
      // Update local state instantly
    }
  )
  .subscribe()
```

When you add/delete a bookmark:
- INSERT → new bookmark appears at top
- DELETE → bookmark disappears
- No page refresh needed!

### Row Level Security (RLS)

Database-level security ensures:
- Users can only SELECT their own bookmarks (`user_id = auth.uid()`)
- Users can only INSERT with their own user_id
- Users can only DELETE their own bookmarks
- Even if someone bypasses the UI, the database enforces security

### Server vs Client Components

- **Server Components**: Used for initial data fetching and authentication checks
  - `app/page.tsx`
  - `app/dashboard/page.tsx`
- **Client Components**: Used for interactivity and realtime features
  - `DashboardClient.tsx`
  - `BookmarkForm.tsx`
  - `BookmarkList.tsx`

This optimization reduces JavaScript sent to the browser and improves performance.

## 🐛 Problems Faced & Solutions

### Problem 1: RLS Policies Not Working

**Issue**: After creating the table, I could insert bookmarks, but they weren't showing up.

**Root Cause**: Row Level Security was enabled but no SELECT policy was created.

**Solution**: Added explicit RLS policies for SELECT, INSERT, and DELETE operations. Always verify policies with:

```sql
SELECT policyname, cmd FROM pg_policies WHERE tablename = 'bookmarks';
```

### Problem 2: OAuth Redirect Loop

**Issue**: After Google login, the app would redirect infinitely between `/auth/callback` and `/dashboard`.

**Root Cause**: The callback route wasn't properly exchanging the auth code for a session.

**Solution**: Implemented proper code exchange in the callback route:

```typescript
const code = requestUrl.searchParams.get('code')
if (code) {
  await supabase.auth.exchangeCodeForSession(code)
}
```

### Problem 3: Realtime Not Updating

**Issue**: Adding bookmarks in one tab didn't appear in another tab.

**Root Cause**: Forgot to enable Realtime replication in Supabase dashboard.

**Solution**: 
1. Go to **Database** > **Replication** in Supabase
2. Enable replication for the `bookmarks` table
3. Alternatively, run: `ALTER PUBLICATION supabase_realtime ADD TABLE public.bookmarks;`

### Problem 4: Server Component Cookie Errors

**Issue**: Getting warnings about cookies being read in Server Components.

**Root Cause**: Next.js 14 App Router has strict rules about cookie access in Server Components.

**Solution**: Wrapped cookie operations in try-catch blocks and used proper Supabase SSR helpers from `@supabase/ssr`:

```typescript
cookies: {
  get(name: string) {
    return cookieStore.get(name)?.value
  },
  set(name: string, value: string, options: any) {
    try {
      cookieStore.set({ name, value, ...options })
    } catch (error) {
      // Handle gracefully
    }
  }
}
```

### Problem 5: Environment Variables Not Loading

**Issue**: App throwing "Invalid Supabase URL" error.

**Root Cause**: Created `.env` instead of `.env.local`.

**Solution**: Next.js requires `.env.local` for local development environment variables. Also ensure variables start with `NEXT_PUBLIC_` to be accessible in browser.

## 📝 Database Schema

```sql
CREATE TABLE bookmarks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    url TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);
```

## 🧪 Testing Checklist

- [ ] Google OAuth login works
- [ ] Bookmarks are saved to database
- [ ] Only logged-in users can access dashboard
- [ ] Users only see their own bookmarks (RLS working)
- [ ] URL validation prevents invalid URLs
- [ ] Adding bookmark in Tab A appears instantly in Tab B (Realtime)
- [ ] Deleting bookmark in Tab A removes from Tab B (Realtime)
- [ ] Logout redirects to login page
- [ ] Empty state shows when no bookmarks
- [ ] Loading states display properly
- [ ] Responsive design works on mobile

## 🔐 Security Features

- Google OAuth (no password management)
- Row Level Security (RLS) on database
- Server-side session validation
- Protected routes with redirects
- XSS protection via React
- CSRF protection via Supabase

## 📄 License

MIT

## 👨‍💻 Author

Built as a micro-challenge project to demonstrate full-stack development proficiency.

## 🙏 Acknowledgments

- Next.js team for the amazing App Router
- Supabase for the excellent backend-as-a-service
- Tailwind CSS for the utility-first styling

---

**Note**: This is a demonstration project. For production use, consider adding:
- Rate limiting
- Bookmark folders/tags
- Search functionality
- Export/import features
- Bookmark favicon fetching
- Analytics
- Error tracking (Sentry)
- E2E testing (Playwright/Cypress)
