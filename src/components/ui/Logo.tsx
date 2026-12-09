import Link from "next/link";
import { Monogram } from "./Icons";
import { cn } from "@/lib/utils";

/**
 * Wordmark built in type + an arch monogram. To use a supplied logo file,
 * replace the contents of this component with <Image src="/images/brand/logo.svg" … />.
 */
export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Mannat Space — home"
      className={cn(
        "group inline-flex items-center gap-3",
        tone === "light" ? "text-ivory" : "text-charcoal",
        className,
      )}
    >
      <Monogram className="h-9 w-9 text-gold transition-transform duration-700 ease-(--ease-luxe) group-hover:-translate-y-0.5" />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.45rem] font-medium tracking-[0.18em] uppercase">Mannat</span>
        <span className="mt-1 text-[0.58rem] font-semibold tracking-[0.62em] uppercase opacity-70">Space</span>
      </span>
    </Link>
  );
}
