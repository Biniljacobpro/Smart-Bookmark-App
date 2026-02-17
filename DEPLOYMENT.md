# Smart Bookmark App - Deployment Guide

This guide covers deploying your Smart Bookmark App to Vercel.

## Prerequisites

- Code pushed to a Git repository (GitHub, GitLab, or Bitbucket)
- Supabase project fully configured (see `supabase/SETUP.md`)
- Environment variables ready

## Method 1: Deploy via Vercel Dashboard (Recommended)

### Step 1: Connect Repository

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **"Add New..."** → **"Project"**
3. Import your Git repository
4. Vercel will auto-detect it's a Next.js project

### Step 2: Configure Project

1. **Framework Preset**: Next.js (auto-detected)
2. **Root Directory**: `./` (leave as default)
3. **Build Command**: `next build` (auto-filled)
4. **Output Directory**: `.next` (auto-filled)

### Step 3: Add Environment Variables

Click **"Environment Variables"** and add:

```
NEXT_PUBLIC_SUPABASE_URL = https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY = your-anon-key-here
```

> **Important**: Add these to **ALL** environments (Production, Preview, Development)

### Step 4: Deploy

1. Click **"Deploy"**
2. Wait 2-3 minutes for build to complete
3. You'll get a URL like: `https://your-app.vercel.app`

## Method 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy to preview
vercel

# Follow prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name? smart-bookmark-app
# - Directory? ./
# - Override settings? No

# Add environment variables
vercel env add NEXT_PUBLIC_SUPABASE_URL
# Paste your Supabase URL when prompted
# Select: Production, Preview, Development (all)

vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
# Paste your anon key when prompted
# Select: Production, Preview, Development (all)

# Deploy to production
vercel --prod
```

## Post-Deployment Configuration

After deployment, you MUST update these settings:

### 1. Update Supabase Redirect URLs

1. Go to your Supabase dashboard
2. Navigate to **Authentication** > **URL Configuration**
3. Update **Site URL**:
   ```
   https://your-app.vercel.app
   ```
4. Add to **Redirect URLs**:
   ```
   https://your-app.vercel.app/**
   http://localhost:3000/**
   ```

### 2. Update Google OAuth Settings

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Navigate to **APIs & Services** > **Credentials**
3. Click on your OAuth 2.0 Client ID
4. Add to **Authorized JavaScript origins**:
   ```
   https://your-app.vercel.app
   ```
5. Ensure **Authorized redirect URIs** includes:
   ```
   https://your-supabase-project.supabase.co/auth/v1/callback
   ```
6. Click **Save**

### 3. Test Production Deployment

1. Visit your Vercel URL: `https://your-app.vercel.app`
2. Click "Continue with Google"
3. Complete OAuth flow
4. Add a bookmark
5. Open in another tab/browser to test realtime sync

## Custom Domain (Optional)

### Add Custom Domain

1. In Vercel dashboard, go to your project
2. Click **Settings** > **Domains**
3. Add your domain (e.g., `bookmarks.yourdomain.com`)
4. Follow DNS configuration instructions
5. Wait for DNS propagation (~5-60 minutes)

### Update Redirect URLs

After adding custom domain, update:

1. **Supabase** redirect URLs to include:
   ```
   https://bookmarks.yourdomain.com/**
   ```

2. **Google OAuth** authorized origins:
   ```
   https://bookmarks.yourdomain.com
   ```

## Troubleshooting

### Build Fails

**Error**: `Module not found` or `Cannot find module`

**Solution**: 
```bash
# Delete node_modules and lock file locally
rm -rf node_modules package-lock.json
npm install
git add package-lock.json
git commit -m "Update package-lock.json"
git push
```

### OAuth Redirect Error

**Error**: `redirect_uri_mismatch`

**Solution**: Double-check Google Cloud Console redirect URIs match exactly:
```
https://your-supabase-project.supabase.co/auth/v1/callback
```

### Environment Variables Not Working

**Error**: `Invalid Supabase URL`

**Solution**: 
1. Go to Vercel dashboard
2. Project **Settings** > **Environment Variables**
3. Ensure variables are added to **all environments**
4. Trigger a new deployment (push a commit or click "Redeploy")

### Realtime Not Working in Production

**Solution**: 
1. Check Supabase **Database** > **Replication**
2. Ensure `bookmarks` table replication is enabled
3. Check browser console for WebSocket errors

### Session Issues / Constant Redirects

**Solution**: 
1. Clear all cookies for your domain
2. Verify Supabase Site URL matches your production URL exactly
3. Check that redirect URLs include the wildcard `/**`

## Continuous Deployment

Once connected, Vercel automatically:
- Deploys every push to `main` branch to production
- Creates preview deployments for pull requests
- Runs builds on every commit

## Environment Management

```bash
# List all environment variables
vercel env ls

# Pull environment variables to local
vercel env pull .env.local

# Remove an environment variable
vercel env rm VARIABLE_NAME
```

## Monitoring & Logs

- **View Logs**: Vercel Dashboard > Your Project > Deployments > Click deployment
- **Analytics**: Available in Vercel Pro plan
- **Errors**: Check Runtime Logs for production errors

## Performance Optimization

Vercel automatically provides:
- ✅ Global CDN
- ✅ Automatic HTTPS
- ✅ Image optimization
- ✅ Edge functions
- ✅ 99.99% uptime SLA

## Cost

- **Hobby Plan**: Free for personal projects
  - Unlimited deployments
  - 100GB bandwidth/month
  - Serverless functions
  
- **Pro Plan**: $20/month
  - Higher limits
  - Analytics
  - Password protection
  - Priority support

## Security Checklist

Before going to production:

- [ ] Environment variables are set correctly
- [ ] RLS policies are enabled on Supabase
- [ ] Google OAuth is configured for production domain
- [ ] Redirect URLs are properly configured
- [ ] HTTPS is working (automatic with Vercel)
- [ ] Test authentication flow end-to-end
- [ ] Verify realtime synchronization works

## Done! 🎉

Your Smart Bookmark App is now live and accessible worldwide!

## Need Help?

- Vercel Docs: https://vercel.com/docs
- Supabase Docs: https://supabase.com/docs
- Next.js Docs: https://nextjs.org/docs
