export function AtlasMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden className={className}>
      <circle cx="16" cy="16" r="13" stroke="currentColor" strokeWidth="2.2" />
      <ellipse cx="16" cy="16" rx="5.6" ry="13" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3.5 12h25M3.5 20h25" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="22.5" cy="9.5" r="3" fill="#22d3ee" />
    </svg>
  );
}

export default function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 transition-colors duration-300 ${light ? "text-white" : "text-ink"} ${className}`}
      aria-label="Atlas"
    >
      <AtlasMark className="h-[22px] w-[22px] md:h-[24px] md:w-[24px]" />
      <span className="text-[17px] font-extrabold tracking-[0.22em] md:text-[18px]">ATLAS</span>
    </span>
  );
}
