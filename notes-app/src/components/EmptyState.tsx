export default function EmptyState() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-gray-50">
      {/* Clipboard Icon */}
      <div className="mb-6">
        <svg
          className="w-24 h-24 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      </div>

      {/* Title */}
      <h3 className="text-2xl font-semibold text-gray-700 mb-3">
        No Project Selected
      </h3>

      {/* Subtitle */}
      <p className="text-gray-500 text-center mb-8 max-w-sm">
        Select a project or get started with a new one
      </p>

      {/* Create Button */}
      <button className="bg-gray-800 hover:bg-gray-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
        Create new project
      </button>
    </div>
  )
}

