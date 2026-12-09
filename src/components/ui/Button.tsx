import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "gold" | "outline" | "outline-light" | "ghost" | "dark";

const base =
  "group relative inline-flex items-center justify-center gap-3 overflow-hidden px-7 py-4 text-[0.72rem] font-semibold tracking-[0.24em] uppercase transition-colors duration-500 ease-(--ease-luxe) disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  gold: "bg-gold text-charcoal hover:bg-charcoal hover:text-ivory",
  dark: "bg-charcoal text-ivory hover:bg-gold hover:text-charcoal",
  outline: "border border-charcoal/30 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory",
  "outline-light": "border border-ivory/40 text-ivory hover:border-gold hover:bg-gold hover:text-charcoal",
  ghost: "px-0 py-2 text-charcoal",
};

type CommonProps = { variant?: Variant; className?: string; children: ReactNode };

export function ButtonLink({
  variant = "gold",
  className,
  children,
  ...props
}: CommonProps & ComponentProps<typeof Link>) {
  return (
    <Link className={cn(base, variants[variant], className)} {...props}>
      {children}
    </Link>
  );
}

export function ExternalButton({
  variant = "gold",
  className,
  children,
  ...props
}: CommonProps & ComponentProps<"a">) {
  return (
    <a className={cn(base, variants[variant], className)} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}

export function Button({ variant = "gold", className, children, ...props }: CommonProps & ComponentProps<"button">) {
  return (
    <button className={cn(base, variants[variant], className)} {...props}>
      {children}
    </button>
  );
}

/** Underlined text link with an animated rule. */
export function TextLink({ className, children, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        "group inline-flex items-center gap-3 text-[0.72rem] font-semibold tracking-[0.24em] uppercase",
        className,
      )}
      {...props}
    >
      <span className="relative pb-1">
        {children}
        <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-100 bg-current transition-transform duration-700 ease-(--ease-luxe) group-hover:scale-x-0" />
        <span className="absolute bottom-0 left-0 h-px w-full origin-right scale-x-0 bg-gold transition-transform delay-150 duration-700 ease-(--ease-luxe) group-hover:origin-left group-hover:scale-x-100" />
      </span>
      <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
}
