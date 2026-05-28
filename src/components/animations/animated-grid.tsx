export function AnimatedGrid({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div className="grid-paper absolute inset-0 opacity-70" />
      <div className="absolute left-1/2 top-0 h-full w-px bg-gradient-to-b from-transparent via-teal/20 to-transparent" />
      <div className="absolute inset-x-0 top-1/3 h-px bg-gradient-to-r from-transparent via-violet/20 to-transparent" />
    </div>
  );
}
