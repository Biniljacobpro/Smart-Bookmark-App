# 🎉 INSTALLATION & RUN INSTRUCTIONS

## ⚡ Quick Commands

### Install and Run (Development)
```powershell
# Navigate to project
cd "d:\Smart Bookmark App"

# Install dependencies
npm install

# Start development server
npm run dev
```

Then open: **http://localhost:3000**

---

## 📦 Complete Installation Steps

### Step 1: Install Node.js Dependencies

```powershell
npm install
```

**Expected Output:**
```
added 350 packages in 30s
```

**Packages Installed:**
- next@14.1.0
- react@18
- @supabase/ssr
- @supabase/supabase-js
- tailwindcss
- typescript
- and more...

### Step 2: Set Up Environment Variables

```powershell
# Copy the example file
copy .env.local.example .env.local

# Edit .env.local and add your Supabase credentials
# Use notepad, VS Code, or any text editor
notepad .env.local
```

Add these values:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### Step 3: Verify Installation

```powershell
# Check if node_modules exists
Test-Path node_modules

# Check if .env.local exists
Test-Path .env.local

# Both should return: True
```

---

## 🚀 Running the Application

### Development Mode (with hot reload)

```powershell
npm run dev
```

**Expected Output:**
```
  ▲ Next.js 14.1.0
  - Local:        http://localhost:3000
  - Network:      http://192.168.x.x:3000

 ✓ Ready in 2.5s
```

**Features:**
- ✅ Hot reload on file changes
- ✅ Fast refresh for components
- ✅ TypeScript type checking
- ✅ Detailed error messages

### Production Mode

```powershell
# Build for production
npm run build

# Start production server
npm start
```

**Expected Output:**
```
 ✓ Creating an optimized production build
 ✓ Compiled successfully
 ✓ Collecting page data
 ✓ Generating static pages
 ✓ Finalizing page optimization

Route (app)                              Size     First Load JS
┌ ○ /                                    137 B          87.2 kB
├ ○ /auth/callback                       137 B          87.2 kB
├ ○ /dashboard                           137 B          87.2 kB
└ ○ /login                               137 B          87.2 kB
```

### Linting

```powershell
npm run lint
```

**Expected Output:**
```
✔ No ESLint warnings or errors
```

---

## 🌐 Access URLs

| Environment | URL |
|-------------|-----|
| **Development** | http://localhost:3000 |
| **Network** | http://YOUR_LOCAL_IP:3000 |
| **Production** | https://your-app.vercel.app |

---

## 🔍 Verify Everything Works

### 1. Check Server is Running

```powershell
# Test if server responds
Invoke-WebRequest -Uri http://localhost:3000 -Method GET
```

**Should return**: HTTP 200 OK

### 2. Open in Browser

```powershell
# Open default browser
Start-Process http://localhost:3000
```

### 3. Test Features

1. **Login**: Click "Continue with Google"
2. **Dashboard**: Should see bookmark form
3. **Add**: Add a test bookmark
4. **Delete**: Delete the bookmark
5. **Realtime**: Open 2 tabs, test sync

---

## 🛑 Stopping the Server

### Graceful Stop

Press: **Ctrl + C** in the terminal

**Expected Output:**
```
^C
Shutting down Next.js server...
```

### Force Stop (if needed)

```powershell
# Find Next.js process
Get-Process -Name node | Stop-Process -Force
```

---

## 🔄 Restarting the Server

```powershell
# Stop (Ctrl + C) then start again
npm run dev
```

**Restart Needed When:**
- ✅ Environment variables changed
- ✅ next.config.js modified
- ✅ Package.json updated
- ❌ NOT needed for code changes (hot reload works)

---

## 📊 Common npm Scripts

| Command | Description |
|---------|-------------|
| `npm install` | Install all dependencies |
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Check code quality |

---

## 🐛 Troubleshooting

### Port 3000 Already in Use

**Error:**
```
Error: listen EADDRINUSE: address already in use :::3000
```

**Solution:**
```powershell
# Option 1: Kill process using port 3000
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process -Force

# Option 2: Use different port
$env:PORT=3001; npm run dev
```

### Module Not Found Errors

**Error:**
```
Module not found: Can't resolve 'module-name'
```

**Solution:**
```powershell
# Delete node_modules and reinstall
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

### Environment Variables Not Loading

**Error:**
```
Invalid Supabase URL
```

**Solution:**
```powershell
# Verify .env.local exists
Get-Content .env.local

# Restart server (Ctrl+C then npm run dev)
```

### TypeScript Errors

**Error:**
```
Type error: ...
```

**Solution:**
```powershell
# Regenerate TypeScript types
npx next telemetry status

# Delete .next cache
Remove-Item -Recurse -Force .next

# Restart dev server
npm run dev
```

### Build Errors

**Error:**
```
Build failed
```

**Solution:**
```powershell
# Clean build
Remove-Item -Recurse -Force .next

# Verify all files exist
Get-ChildItem -Recurse

# Try build again
npm run build
```

---

## 📁 File Locations

```
d:\Smart Bookmark App\
├── node_modules\          # Dependencies (created after npm install)
├── .next\                 # Build output (created after npm run dev/build)
├── app\                   # Application code
├── components\            # React components
├── lib\                   # Utilities
├── supabase\              # Database schema
├── .env.local            # Environment variables (CREATE THIS!)
├── package.json          # Dependencies list
└── README.md             # Documentation
```

---

## 🎯 Next Steps After Running

1. **Configure Supabase**: Follow `supabase/SETUP.md`
2. **Test Features**: Follow `CHECKLIST.md`
3. **Deploy**: Follow `DEPLOYMENT.md`
4. **Customize**: Edit components and styles

---

## 📞 Getting Help

**If the server won't start:**
1. Check Node.js is installed: `node --version`
2. Check npm is installed: `npm --version`
3. Verify you're in correct directory: `pwd`
4. Check environment variables: `Get-Content .env.local`
5. Review error messages carefully

**Logs Location:**
- Terminal output (where npm run dev is running)
- Browser console (F12 in browser)
- Supabase logs (Dashboard > Logs)

---

## ✅ Success Indicators

You'll know everything works when:
- ✅ Server starts without errors
- ✅ Can access http://localhost:3000
- ✅ No red errors in terminal
- ✅ Page loads in browser
- ✅ No console errors (F12)

---

## 🎉 You're Ready!

The app is now running at: **http://localhost:3000**

Follow these guides next:
1. **First Time**: Read `QUICKSTART.md`
2. **Setup Supabase**: Read `supabase/SETUP.md`
3. **Deploy**: Read `DEPLOYMENT.md`

---

*Happy coding! 🚀*
