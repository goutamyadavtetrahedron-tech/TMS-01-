export default function Preloader() {
  const letters = ["T", "E", "T", "R", "A", "H", "E", "D", "R", "O", "N"];

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#001730]/95 backdrop-blur-xs"
      role="status"
      aria-label="Loading"
    >
      <div className="flex flex-col items-center gap-5 px-4">
        <div className="w-12 h-12 rounded-full border-4 border-white/20 border-t-[#ff5e14] animate-spin" />
        <div className="flex items-center gap-1.5 sm:gap-2.5 tracking-[0.25em] text-lg sm:text-2xl font-extrabold text-white select-none">
          {letters.map((letter, idx) => (
            <span
              key={idx}
              className="inline-block animate-pulse"
              style={{ animationDelay: `${idx * 75}ms` }}
            >
              {letter}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
