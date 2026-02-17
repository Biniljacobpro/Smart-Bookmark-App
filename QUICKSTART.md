# ⚡ Quick Start Guide

Get the Smart Bookmark App running in 5 minutes!

## 🎯 Prerequisites

- Node.js 18+ installed ([download](https://nodejs.org/))
- A Supabase account (free tier works!)
- A Google Cloud account (for OAuth)

## 📋 Step-by-Step Setup

### 1️⃣ Install Dependencies (1 min)

```bash
cd smart-bookmark-app
npm install
```

### 2️⃣ Set Up Supabase (2 mins)

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for it to initialize (~2 minutes)
3. Go to **SQL Editor** and run the contents of `supabase/schema.sql`
4. Go to **Database** > **Replication** and enable the `bookmarks` table

### 3️⃣ Configure Environment Variables (30 seconds)

1. Copy the example file:
   ```bash
   copy .env.local.example .env.local
   ```

2. In Supabase dashboard, go to **Settings** > **API**

3. Copy these values into `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=<your-project-url>
   NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-anon-key>
   ```

### 4️⃣ Set Up Google OAuth (2 mins)

#### A. Get Google Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Go to **APIs & Services** > **Credentials**
4. Click **Create Credentials** > **OAuth client ID**
5. Configure consent screen if needed (just fill app name and email)
6. Application type: **Web application**
7. Add authorized redirect URI:
   ```
   https://<your-supabase-project-ref>.supabase.co/auth/v1/callback
   ```
8. Copy **Client ID** and **Client Secret**

#### B. Add to Supabase

1. In Supabase, go to **Authentication** > **Providers**
2. Find **Google** and enable it
3. Paste your Client ID and Client Secret
4. Click **Save**

#### C. Configure URLs

1. Go to **Authentication** > **URL Configuration**
2. Set Site URL: `http://localhost:3000`
3. Add redirect URL: `http://localhost:3000/**`

### 5️⃣ Run the App! (10 seconds)

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

## ✅ Verify It's Working

1. **Login**: Click "Continue with Google" → Should redirect to Google
2. **Authenticate**: Sign in with your Google account
3. **Dashboard**: Should see the dashboard with "Add Bookmark" form
4. **Add Bookmark**:
   - Title: `GitHub`
   - URL: `https://github.com`
   - Click "Add Bookmark"
5. **See It**: Bookmark should appear below the form
6. **Test Realtime**:
   - Open another browser tab at `http://localhost:3000`
   - Add a bookmark in one tab
   - Watch it appear instantly in the other tab! ✨

## 🐛 Troubleshooting

### "Invalid Supabase URL" Error
- Check `.env.local` exists (not `.env.local.example`)
- Verify values are correct (no quotes needed)
- Restart dev server: `Ctrl+C` then `npm run dev`

### Google OAuth Not Working
- Verify redirect URI in Google Console matches exactly:
  `https://<your-ref>.supabase.co/auth/v1/callback`
- Check Client ID/Secret in Supabase match Google Console
- Try in incognito mode (cache issues)

### Bookmarks Not Showing
- Check SQL schema ran successfully (no errors)
- Verify RLS policies exist:
  ```sql
  SELECT * FROM pg_policies WHERE tablename = 'bookmarks';
  ```
- Check browser console for errors (F12)

### Realtime Not Working
- Go to Supabase **Database** > **Replication**
- Make sure `bookmarks` table is enabled (toggle ON)
- Refresh the page

## 🎓 What's Next?

1. Read the full [README.md](README.md) for detailed documentation
2. Check [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) to understand the codebase
3. See [DEPLOYMENT.md](DEPLOYMENT.md) to deploy to Vercel
4. Customize the UI in `app/globals.css` and components

## 📚 Detailed Guides

- **Full Supabase Setup**: See `supabase/SETUP.md`
- **Deployment to Vercel**: See `DEPLOYMENT.md`
- **Understanding the Code**: See `PROJECT_STRUCTURE.md`

## 💬 Need Help?

- Check existing issues in the repo
- Read the detailed README.md
- Review Supabase logs (Settings > Logs)
- Check browser console for errors (F12)

---

**🎉 Congratulations!** You now have a fully functional bookmark app with realtime sync!

Try opening it in multiple tabs and watch the magic happen ✨
