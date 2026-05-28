export function ArchitectureLines({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      viewBox="0 0 1200 720"
      fill="none"
      preserveAspectRatio="none"
    >
      <path
        d="M120 525C240 345 360 410 455 270C546 136 696 215 780 160C894 85 990 145 1080 70"
        stroke="url(#line-a)"
        strokeWidth="1.5"
        strokeDasharray="8 14"
        className="animate-beam"
      />
      <path
        d="M70 210C228 290 305 120 430 220C558 322 682 284 795 405C903 520 1030 420 1140 520"
        stroke="url(#line-b)"
        strokeWidth="1.5"
        strokeDasharray="10 16"
        className="animate-beam"
      />
      <circle cx="455" cy="270" r="5" fill="#0F8B8D" />
      <circle cx="780" cy="160" r="5" fill="#7B61FF" />
      <circle cx="795" cy="405" r="5" fill="#132F5C" />
      <defs>
        <linearGradient id="line-a" x1="120" y1="525" x2="1080" y2="70">
          <stop stopColor="#0F8B8D" stopOpacity="0" />
          <stop offset=".5" stopColor="#0F8B8D" stopOpacity=".58" />
          <stop offset="1" stopColor="#7B61FF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="line-b" x1="70" y1="210" x2="1140" y2="520">
          <stop stopColor="#7B61FF" stopOpacity="0" />
          <stop offset=".52" stopColor="#7B61FF" stopOpacity=".42" />
          <stop offset="1" stopColor="#0F8B8D" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}
