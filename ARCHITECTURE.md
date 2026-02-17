# 🏗️ Architecture Diagram

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT BROWSER                          │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    Next.js 14 App                        │  │
│  │                                                          │  │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │  │
│  │  │    Login     │  │  Dashboard   │  │   Callback   │  │  │
│  │  │    Page      │  │    Page      │  │    Route     │  │  │
│  │  │  (Client)    │  │  (Server)    │  │   (Server)   │  │  │
│  │  └──────────────┘  └──────────────┘  └──────────────┘  │  │
│  │                                                          │  │
│  │  ┌─────────────────────────────────────────────────┐   │  │
│  │  │            Client Components                    │   │  │
│  │  │  ┌──────────┐ ┌──────────┐ ┌──────────────┐   │   │  │
│  │  │  │Bookmark  │ │Bookmark  │ │ Bookmark     │   │   │  │
│  │  │  │  Form    │ │  List    │ │   Item       │   │   │  │
│  │  │  └──────────┘ └──────────┘ └──────────────┘   │   │  │
│  │  └─────────────────────────────────────────────────┘   │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                 Supabase Client (Browser)                │  │
│  │              @supabase/ssr (Browser)                     │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTPS
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                         SUPABASE CLOUD                          │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    Authentication                         │  │
│  │  ┌──────────────────────────────────────────────────┐   │  │
│  │  │         Google OAuth 2.0 Provider                │   │  │
│  │  └──────────────────────────────────────────────────┘   │  │
│  └──────────────────────────────────────────────────────────┘  │
│                              │                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                  PostgreSQL Database                      │  │
│  │                                                          │  │
│  │  ┌─────────────────────────────────────────────────┐   │  │
│  │  │         bookmarks table                         │   │  │
│  │  │  - id (uuid)                                    │   │  │
│  │  │  - user_id (uuid) → auth.users                 │   │  │
│  │  │  - title (text)                                 │   │  │
│  │  │  - url (text)                                   │   │  │
│  │  │  - created_at (timestamptz)                     │   │  │
│  │  └─────────────────────────────────────────────────┘   │  │
│  │                                                          │  │
│  │  ┌─────────────────────────────────────────────────┐   │  │
│  │  │         Row Level Security (RLS)                │   │  │
│  │  │  - SELECT: user_id = auth.uid()                │   │  │
│  │  │  - INSERT: user_id = auth.uid()                │   │  │
│  │  │  - DELETE: user_id = auth.uid()                │   │  │
│  │  └─────────────────────────────────────────────────┘   │  │
│  └──────────────────────────────────────────────────────────┘  │
│                              │                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    Realtime Engine                        │  │
│  │  - Listens to bookmarks table changes                    │  │
│  │  - Broadcasts to subscribed clients                      │  │
│  │  - WebSocket connections                                 │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ WebSocket
                              ▼
                    ┌──────────────────┐
                    │   All Connected  │
                    │  Browser Tabs    │
                    │  (Realtime Sync) │
                    └──────────────────┘
```

## Authentication Flow

```
┌──────────┐     1. Click         ┌──────────┐
│  User    │ ──────────────────> │  Login   │
│          │   "Continue with    │  Page    │
└──────────┘      Google"        └──────────┘
                                       │
                                       │ 2. Redirect to
                                       ▼
                                  ┌──────────┐
                                  │  Google  │
                                  │  OAuth   │
                                  └──────────┘
                                       │
                                       │ 3. User approves
                                       ▼
                                  ┌──────────┐
                                  │ Callback │
                                  │  Route   │
                                  └──────────┘
                                       │
                                       │ 4. Exchange code
                                       │    for session
                                       ▼
                                  ┌──────────┐
                                  │ Supabase │
                                  │   Auth   │
                                  └──────────┘
                                       │
                                       │ 5. Session created
                                       ▼
                                  ┌──────────┐
                                  │Dashboard │
                                  │  Page    │
                                  └──────────┘
```

## Realtime Data Flow

```
Tab 1                           Supabase                      Tab 2
┌──────────┐                  ┌──────────┐                 ┌──────────┐
│          │                  │          │                 │          │
│  User    │  1. Add Bookmark │PostgreSQL│                 │  User    │
│  Action  │ ───────────────> │ Database │                 │          │
│          │                  │          │                 │          │
└──────────┘                  └──────────┘                 └──────────┘
                                    │
                                    │ 2. INSERT event
                                    ▼
                              ┌──────────┐
                              │Realtime  │
                              │ Engine   │
                              └──────────┘
                                    │
                     ┌──────────────┴──────────────┐
                     │ 3. Broadcast to subscribers │
                     ▼                             ▼
            ┌──────────┐                   ┌──────────┐
            │  Tab 1   │                   │  Tab 2   │
            │ (Update) │                   │ (Update) │
            └──────────┘                   └──────────┘
                 │                              │
                 │ 4. Update UI                 │ 4. Update UI
                 ▼                              ▼
         ┌──────────────┐               ┌──────────────┐
         │New bookmark  │               │New bookmark  │
         │appears       │               │appears       │
         │instantly!    │               │instantly!    │
         └──────────────┘               └──────────────┘
```

## Component Hierarchy

```
app/layout.tsx (Root Layout)
│
├── app/page.tsx (Home - Redirect Logic)
│
├── app/login/page.tsx (Login Page)
│   └── Client Component
│       └── Google OAuth Button
│
└── app/dashboard/page.tsx (Dashboard - Server Component)
    └── DashboardClient.tsx (Client Component)
        │
        ├── Header
        │   ├── Title & Email
        │   └── Logout Button
        │
        ├── BookmarkForm (Client Component)
        │   ├── Title Input
        │   ├── URL Input
        │   ├── Validation Logic
        │   └── Submit Button
        │
        └── BookmarkList (Client Component)
            ├── Realtime Subscription
            ├── Loading State
            ├── Empty State
            └── BookmarkItem[] (Client Component)
                ├── Bookmark Info
                ├── Open Link Button
                └── Delete Button
```

## File Dependency Graph

```
app/page.tsx
├── lib/supabaseServer.ts
└── next/navigation

app/dashboard/page.tsx
├── lib/supabaseServer.ts
├── app/dashboard/DashboardClient.tsx
└── next/navigation

app/dashboard/DashboardClient.tsx
├── lib/supabaseBrowser.ts
├── components/BookmarkForm.tsx
├── components/BookmarkList.tsx
└── @supabase/supabase-js (types)

components/BookmarkForm.tsx
├── lib/supabaseBrowser.ts
└── react (useState)

components/BookmarkList.tsx
├── lib/supabaseBrowser.ts
├── lib/types.ts
├── components/BookmarkItem.tsx
├── react (useState, useEffect)
└── @supabase/supabase-js (RealtimeChannel)

components/BookmarkItem.tsx
├── lib/types.ts
└── react (useState)

lib/supabaseBrowser.ts
└── @supabase/ssr

lib/supabaseServer.ts
├── @supabase/ssr
└── next/headers
```

## Database Relationships

```
┌─────────────────────┐
│    auth.users       │
│  (Supabase Auth)    │
│                     │
│  - id (uuid) ◄──────┼──────────┐
│  - email            │          │
│  - ...              │          │
└─────────────────────┘          │
                                 │
                                 │ FOREIGN KEY
                                 │ ON DELETE CASCADE
                                 │
                        ┌────────┴────────┐
                        │   bookmarks     │
                        │                 │
                        │  - id (uuid)    │
                        │  - user_id ───┐ │
                        │  - title       │ │
                        │  - url         │ │
                        │  - created_at  │ │
                        └────────────────┘ │
                                           │
                        ┌──────────────────┘
                        │
                        ▼
              RLS Policy: user_id = auth.uid()
```

## Request Flow (Add Bookmark)

```
1. User fills form and clicks "Add Bookmark"
   │
   ▼
2. BookmarkForm.tsx validates input
   │
   ▼
3. supabaseBrowser.ts sends INSERT request
   │
   ▼
4. Supabase API receives request
   │
   ▼
5. RLS checks: auth.uid() = user_id ✓
   │
   ▼
6. PostgreSQL inserts row
   │
   ▼
7. Realtime Engine detects INSERT event
   │
   ▼
8. Broadcast to all subscribed clients
   │
   ├──────────────┬──────────────┐
   ▼              ▼              ▼
Tab 1          Tab 2          Tab 3
(Instant)      (Instant)      (Instant)
```

## Deployment Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    GitHub Repository                     │
│                  (Source Code)                          │
└─────────────────────────────────────────────────────────┘
                        │
                        │ Push
                        ▼
┌─────────────────────────────────────────────────────────┐
│                      Vercel                             │
│                                                         │
│  ┌──────────────────────────────────────────────────┐  │
│  │              Build Process                       │  │
│  │  1. npm install                                  │  │
│  │  2. npm run build                                │  │
│  │  3. Optimize for production                      │  │
│  └──────────────────────────────────────────────────┘  │
│                        │                                │
│                        ▼                                │
│  ┌──────────────────────────────────────────────────┐  │
│  │          Global CDN (Edge Network)               │  │
│  │  - Automatic HTTPS                               │  │
│  │  - Asset optimization                            │  │
│  │  - Serverless functions                          │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                        │
                        │ HTTPS
                        ▼
                  ┌──────────┐
                  │  Users   │
                  │ Worldwide│
                  └──────────┘
```

---

## Technology Stack Visualization

```
┌─────────────────────────────────────────────────────────────┐
│                      PRESENTATION LAYER                      │
│  ┌───────────────┬───────────────┬─────────────────────┐   │
│  │   Next.js 14  │   React 18    │   TypeScript 5      │   │
│  │  (App Router) │               │  (Strict Mode)      │   │
│  └───────────────┴───────────────┴─────────────────────┘   │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              Tailwind CSS 3                         │   │
│  │           (Dark Mode, Responsive)                   │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                      BACKEND LAYER                           │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                  Supabase                           │   │
│  │  ┌──────────────┬──────────────┬────────────────┐  │   │
│  │  │     Auth     │   Database   │   Realtime     │  │   │
│  │  │  (Google)    │ (PostgreSQL) │  (WebSocket)   │  │   │
│  │  └──────────────┴──────────────┴────────────────┘  │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    DEPLOYMENT LAYER                          │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                     Vercel                          │   │
│  │  - Global CDN                                       │   │
│  │  - Serverless Functions                             │   │
│  │  - Automatic HTTPS                                  │   │
│  │  - Preview Deployments                              │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

---

*These diagrams provide a visual understanding of the system architecture, data flow, and component relationships in the Smart Bookmark App.*
