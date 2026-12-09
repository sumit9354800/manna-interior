/** Slow, CSS-only marquee band (no JS). Paused for reduced-motion users by the global rule. */
export function Marquee({ words }: { words: string[] }) {
  const row = (hidden?: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden}>
      {words.map((w) => (
        <span key={w} className="flex items-center font-serif text-5xl whitespace-nowrap text-charcoal md:text-7xl">
          <span className="px-8 md:px-12">{w}</span>
          <span className="text-2xl text-gold">✦</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className="overflow-hidden border-y border-charcoal/10 bg-ivory py-8 md:py-10">
      <div className="flex w-max animate-[marquee_38s_linear_infinite] hover:[animation-play-state:paused]">
        {row()}
        {row(true)}
      </div>
    </div>
  );
}
