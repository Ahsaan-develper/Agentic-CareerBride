export default function Loading() {
  // We create an array of 3 to show multiple skeleton cards
  const skeletons = [1, 2, 3];

  return (
    <div className="min-h-screen bg-gray-50 pt-24 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-6">
        
        {/* Search Bar Skeleton Placeholder */}
        <div className="h-14 w-full bg-white rounded-2xl border border-gray-100 animate-pulse mb-10"></div>

        {skeletons.map((i) => (
          <div 
            key={i} 
            className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-6 animate-pulse"
          >
            {/* Header: Avatar + Name */}
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gray-200 rounded-2xl"></div>
              <div className="space-y-2">
                <div className="h-4 w-32 bg-gray-200 rounded-md"></div>
                <div className="h-3 w-20 bg-gray-100 rounded-md"></div>
              </div>
            </div>

            {/* Content: Title + Description */}
            <div className="space-y-3">
              <div className="h-7 w-3/4 bg-gray-200 rounded-lg"></div>
              <div className="space-y-2">
                <div className="h-4 w-full bg-gray-100 rounded-md"></div>
                <div className="h-4 w-full bg-gray-100 rounded-md"></div>
                <div className="h-4 w-2/3 bg-gray-100 rounded-md"></div>
              </div>
            </div>

            {/* Media Placeholder */}
            <div className="h-48 w-full bg-gray-50 rounded-2xl"></div>

            {/* Footer: Buttons */}
            <div className="flex justify-between items-center pt-4 border-t border-gray-50">
              <div className="h-10 w-28 bg-gray-100 rounded-xl"></div>
              <div className="h-10 w-36 bg-gray-200 rounded-xl"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}