'use client'

import { useEffect, useState } from 'react'
import { createBrowserClient } from '@/lib/supabaseBrowser'
import type { Bookmark } from '@/lib/types'
import BookmarkItem from './BookmarkItem'
import type { RealtimeChannel } from '@supabase/supabase-js'

interface BookmarkListProps {
  userId: string
}

export default function BookmarkList({ userId }: BookmarkListProps) {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const supabase = createBrowserClient()

  useEffect(() => {
    // Initial fetch
    fetchBookmarks()

    // Setup realtime subscription
    let channel: RealtimeChannel | null = null
    
    // Small delay to avoid StrictMode double-mount cleanup issue in dev
    const timeoutId = setTimeout(() => {
      channel = supabase
        .channel('bookmarks_changes')
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'bookmarks',
            filter: `user_id=eq.${userId}`,
          },
          (payload) => {
            console.log('🔥 Realtime event received:', payload.eventType, payload)
            
            if (payload.eventType === 'INSERT') {
              console.log('➕ Adding new bookmark:', payload.new)
              setBookmarks((current) => [payload.new as Bookmark, ...current])
            } else if (payload.eventType === 'DELETE') {
              console.log('🗑️ DELETE event received')
              console.log('   Deleting ID:', payload.old.id)
              setBookmarks((current) => {
                console.log('   Current bookmarks:', current.map(b => b.id))
                const filtered = current.filter((bookmark) => {
                  const keep = bookmark.id !== payload.old.id
                  console.log(`   ${bookmark.id} === ${payload.old.id}? ${!keep} (${keep ? 'KEEP' : 'REMOVE'})`)
                  return keep
                })
                console.log('   Bookmarks before:', current.length, 'after:', filtered.length)
                return filtered
              })
            } else if (payload.eventType === 'UPDATE') {
              console.log('✏️ Updating bookmark:', payload.new)
              setBookmarks((current) =>
                current.map((bookmark) =>
                  bookmark.id === payload.new.id
                    ? (payload.new as Bookmark)
                    : bookmark
                )
              )
            }
          }
        )
        .subscribe((status) => {
          console.log('📡 Realtime subscription status:', status)
        })
    }, 100)

    // Cleanup subscription on unmount
    return () => {
      clearTimeout(timeoutId)
      if (channel) {
        supabase.removeChannel(channel)
      }
    }
  }, [userId, supabase])

  const fetchBookmarks = async () => {
    try {
      setLoading(true)
      setError(null)

      const { data, error: fetchError } = await supabase
        .from('bookmarks')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })

      if (fetchError) throw fetchError

      setBookmarks(data || [])
    } catch (err: any) {
      setError(err.message || 'Failed to fetch bookmarks')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      const { error: deleteError } = await supabase
        .from('bookmarks')
        .delete()
        .eq('id', id)
        .eq('user_id', userId)

      if (deleteError) throw deleteError
    } catch (err: any) {
      alert(err.message || 'Failed to delete bookmark')
    }
  }

  if (loading) {
    return (
      <div className="bg-gray-900 rounded-lg p-8 border border-gray-800">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-gray-900 rounded-lg p-8 border border-gray-800">
        <div className="text-center">
          <p className="text-red-400 mb-4">{error}</p>
          <button
            onClick={fetchBookmarks}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  if (bookmarks.length === 0) {
    return (
      <div className="bg-gray-900 rounded-lg p-12 border border-gray-800">
        <div className="text-center">
          <svg
            className="mx-auto h-12 w-12 text-gray-600 mb-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
            />
          </svg>
          <h3 className="text-lg font-medium text-gray-400 mb-2">
            No bookmarks yet
          </h3>
          <p className="text-gray-500">
            Add your first bookmark using the form above
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <h2 className="text-xl font-semibold text-white mb-4">
        Your Bookmarks ({bookmarks.length})
      </h2>
      {bookmarks.map((bookmark) => (
        <BookmarkItem
          key={bookmark.id}
          bookmark={bookmark}
          onDelete={handleDelete}
        />
      ))}
    </div>
  )
}
