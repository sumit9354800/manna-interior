import { stats } from "@/data/home";
import { showPlaceholders } from "@/config/site";
import { StatCounter } from "./StatCounter";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";
import { Reveal } from "@/components/motion/Reveal";
import Image from "next/image";
import { photo } from "@/lib/photos";

/**
 * Verified stats are always shown. Unverified ones appear only as marked placeholders
 * in development — the section is omitted in production until numbers are confirmed.
 */
export function StatsSection() {
  const visible = stats.filter((s) => (s.verified && s.value !== null) || showPlaceholders);
  if (visible.length === 0) return null;

  return (
    <section data-header="dark" className="relative overflow-hidden bg-charcoal py-24 text-ivory md:py-32" aria-label="Mannat Space in numbers">
      <Image src={photo("home/stats.jpg").src} alt="" fill sizes="100vw" className="object-cover opacity-25" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/85 to-charcoal/70" />
      <div className="container-luxe relative">
        <Reveal as="dl" className="grid grid-cols-2 gap-y-14 lg:grid-cols-4" stagger={0.1}>
          {visible.map((s) => (
            <div key={s.label} className="border-l border-gold/30 pl-6 md:pl-10">
              <dd className="font-serif text-6xl leading-none text-gold md:text-7xl">
                {s.verified && s.value !== null ? <StatCounter value={s.value} suffix={s.suffix} /> : "—"}
              </dd>
              <dt className="mt-4 text-[0.7rem] font-semibold tracking-[0.24em] text-ivory/70 uppercase">{s.label}</dt>
              {!s.verified && <PlaceholderBadge label="Awaiting verified number" className="mt-4" />}
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
