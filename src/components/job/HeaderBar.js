export default function HeaderBar() {
  return (
    <div className="flex items-center gap-3 mb-6">
      {/* Change Job Reference */}
      <button
        className="
          flex-1
          h-10
          rounded-full
          bg-purple-300
          text-white
          font-medium
          text-sm
          flex
          items-center
          justify-center
          gap-2
          cursor-pointer
          hover:bg-purple-500
          transition-all
          duration-200
          hover:shadow-[0_4px_12px_rgba(168,85,247,0.4)]
        "
      >
        <span className="text-white/90">↻</span>
        <span>Change Job Reference</span>
      </button>

      {/* Sort / Top matched */}
      <button
        className="
          h-10
          px-4
          rounded-full
          bg-white
          border
          text-sm
          font-medium
          text-gray-800
          flex
          items-center
          gap-2
          cursor-pointer
          hover:bg-gray-50
          transition
        "
      >
        <span className="text-gray-500">☰</span>
        <span>Top matched</span>
      </button>
    </div>
  );
}
