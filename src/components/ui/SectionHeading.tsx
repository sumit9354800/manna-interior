import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  as: Tag = "h2",
  className,
}: Props) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p
          className={cn(
            "eyebrow mb-6 flex items-center gap-4",
            align === "center" && "justify-center",
            tone === "light" ? "text-gold" : "text-gold-ink",
          )}
        >
          <span aria-hidden className="h-px w-10 bg-gold" />
          {eyebrow}
        </p>
      )}
      <Tag
        className={cn(
          "text-[2.6rem] leading-[1.02] sm:text-5xl lg:text-[4.2rem]",
          tone === "light" ? "text-ivory" : "text-charcoal",
        )}
      >
        {title}
      </Tag>
      {description && (
        <p className={cn("mt-6 max-w-xl text-base md:text-lg", align === "center" && "mx-auto", tone === "light" ? "text-ivory/70" : "text-stone")}>
          {description}
        </p>
      )}
    </div>
  );
}
