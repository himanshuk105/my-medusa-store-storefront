const SkeletonProductPreview = () => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 animate-pulse">
      {/* Image skeleton */}
      <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-gray-200/20 to-transparent" />
      </div>

      {/* Content skeleton */}
      <div className="p-6 space-y-4">
        <div className="space-y-2">
          <div className="h-6 bg-gray-200 rounded-md w-3/4"></div>
          <div className="h-4 bg-gray-100 rounded w-1/2"></div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="h-8 bg-gray-200 rounded-md w-20"></div>
          <div className="flex gap-2">
            <div className="w-2 h-2 bg-gray-200 rounded-full"></div>
            <div className="w-2 h-2 bg-gray-100 rounded-full"></div>
            <div className="w-2 h-2 bg-gray-100 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SkeletonProductPreview
