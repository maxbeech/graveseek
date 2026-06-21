import { MARK } from "@/lib/brand";

// The headstone mark, shared by the wordmark, favicon and OG image.
export function Mark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox={MARK.viewBox} className={className} aria-hidden="true">
      <path d={MARK.stone} className="fill-moss-600" />
      <path d={MARK.rule} className="stroke-paper" strokeWidth={1.4} strokeLinecap="round" />
      <path d={MARK.plaque} className="fill-paper/90" />
      <path d={MARK.plaque} className="fill-none stroke-brass-400" strokeWidth={0.8} />
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className="flex items-center gap-2.5">
      <Mark className="h-8 w-8" />
      <span className="font-display text-[1.55rem] font-semibold tracking-tight text-ink-900">
        Grave<span className="text-moss-600">Seek</span>
      </span>
    </span>
  );
}
