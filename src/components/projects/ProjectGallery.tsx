"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { ImageAsset } from "@/types/content";
import { cn } from "@/lib/utils";

/** Editorial gallery with an accessible lightbox (keyboard, focus return, Escape to close). */
export function ProjectGallery({ images, title }: { images: ImageAsset[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(null);
    trigger.current?.focus();
  }, []);
  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (open === null) return;
    closeBtn.current?.focus();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open, close, step]);

  return (
    <>
      <div className="grid gap-5 md:grid-cols-12">
        {images.map((img, i) => {
          const tall = img.height > img.width;
          return (
            <button
              key={img.src}
              type="button"
              onClick={(e) => {
                trigger.current = e.currentTarget;
                setOpen(i);
              }}
              className={cn(
                "group relative overflow-hidden bg-beige",
                tall ? "aspect-[4/5] md:col-span-5" : "aspect-[3/2] md:col-span-7",
                i % 4 === 3 && "md:col-span-12 md:aspect-[21/9]",
              )}
              aria-label={`Open image ${i + 1} of ${images.length}: ${img.alt}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes={tall ? "(min-width: 768px) 42vw, 100vw" : "(min-width: 768px) 58vw, 100vw"}
                className="object-cover transition-transform duration-[1600ms] ease-(--ease-luxe) group-hover:scale-[1.04]"
              />
            </button>
          );
        })}
      </div>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} gallery`}
          data-lenis-prevent
          className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal/95 p-4 md:p-12"
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          <button ref={closeBtn} type="button" onClick={close} aria-label="Close gallery" className="absolute top-5 right-5 grid h-12 w-12 place-items-center border border-ivory/25 text-ivory hover:border-gold hover:text-gold">
            <X className="h-5 w-5" />
          </button>
          <div className="relative h-full max-h-[85vh] w-full max-w-6xl">
            <Image src={images[open].src} alt={images[open].alt} fill sizes="100vw" className="object-contain" />
          </div>
          {images.length > 1 && (
            <>
              <button type="button" onClick={() => step(-1)} aria-label="Previous image" className="absolute left-4 grid h-12 w-12 place-items-center border border-ivory/25 text-ivory hover:border-gold hover:text-gold md:left-8">
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next image" className="absolute right-4 grid h-12 w-12 place-items-center border border-ivory/25 text-ivory hover:border-gold hover:text-gold md:right-8">
                <ArrowRight className="h-5 w-5" />
              </button>
            </>
          )}
          <p className="absolute bottom-5 text-sm text-ivory/60 tabular-nums">
            {open + 1} / {images.length}
          </p>
        </div>
      )}
    </>
  );
}
