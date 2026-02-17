export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-950">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header skeleton */}
        <div className="flex items-center justify-between mb-8 animate-pulse">
          <div>
            <div className="h-9 w-48 bg-gray-800 rounded mb-2"></div>
            <div className="h-5 w-64 bg-gray-800 rounded"></div>
          </div>
          <div className="h-10 w-24 bg-gray-800 rounded-lg"></div>
        </div>

        {/* Form skeleton */}
        <div className="bg-gray-900 rounded-lg p-6 border border-gray-800 mb-8 animate-pulse">
          <div className="h-6 w-40 bg-gray-800 rounded mb-4"></div>
          <div className="space-y-4">
            <div>
              <div className="h-4 w-16 bg-gray-800 rounded mb-2"></div>
              <div className="h-10 w-full bg-gray-800 rounded-lg"></div>
            </div>
            <div>
              <div className="h-4 w-12 bg-gray-800 rounded mb-2"></div>
              <div className="h-10 w-full bg-gray-800 rounded-lg"></div>
            </div>
            <div className="h-10 w-full bg-gray-800 rounded-lg"></div>
          </div>
        </div>

        {/* Bookmarks skeleton */}
        <div className="space-y-3">
          <div className="h-6 w-48 bg-gray-800 rounded mb-4 animate-pulse"></div>
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-gray-900 rounded-lg p-4 border border-gray-800 animate-pulse">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="h-5 w-3/4 bg-gray-800 rounded mb-2"></div>
                  <div className="h-4 w-1/2 bg-gray-800 rounded mb-2"></div>
                  <div className="h-3 w-32 bg-gray-800 rounded"></div>
                </div>
                <div className="flex gap-2">
                  <div className="w-9 h-9 bg-gray-800 rounded-lg"></div>
                  <div className="w-9 h-9 bg-gray-800 rounded-lg"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
