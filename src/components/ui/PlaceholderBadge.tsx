import { cn } from "@/lib/utils";

/** Visible marker for content that must be replaced with verified business information. */
export function PlaceholderBadge({ label = "Placeholder", className }: { label?: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 border border-dashed border-gold/70 bg-ivory/90 px-2 py-0.5 text-[0.6rem] font-semibold tracking-[0.18em] text-gold-ink uppercase",
        className,
      )}
    >
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gold" />
      {label}
    </span>
  );
}
