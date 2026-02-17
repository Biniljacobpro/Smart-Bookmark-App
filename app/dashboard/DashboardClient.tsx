'use client'

import { useState } from 'react'
import { createBrowserClient } from '@/lib/supabaseBrowser'
import { useRouter } from 'next/navigation'
import BookmarkForm from '@/components/BookmarkForm'
import BookmarkList from '@/components/BookmarkList'
import type { User } from '@supabase/supabase-js'

interface DashboardClientProps {
  user: User
}

export default function DashboardClient({ user }: DashboardClientProps) {
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createBrowserClient()

  const handleLogout = async () => {
    try {
      setLoading(true)
      await supabase.auth.signOut()
      router.push('/login')
      router.refresh()
    } catch (error) {
      console.error('Error logging out:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">
              My Bookmarks
            </h1>
            <p className="text-gray-400">
              Welcome back, {user.user_metadata?.full_name || user.email}
            </p>
          </div>
          <button
            onClick={handleLogout}
            disabled={loading}
            className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors disabled:opacity-50"
          >
            {loading ? 'Logging out...' : 'Logout'}
          </button>
        </div>

        {/* Add Bookmark Form */}
        <div className="mb-8">
          <BookmarkForm userId={user.id} />
        </div>

        {/* Bookmarks List */}
        <BookmarkList userId={user.id} />
      </div>
    </div>
  )
}
