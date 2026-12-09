"use client";

import Image from "next/image";
import { useEffect } from "react";
import Link from "next/link";

/** Route-level error boundary: keeps header/footer and offers recovery instead of a blank page. */
export default function RouteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("[route error]", error);
  }, [error]);

  return (
    <section data-header="dark" className="relative flex min-h-svh items-center overflow-hidden bg-charcoal text-ivory">
      <Image src="/images/heroes/not-found.jpg" alt="" fill preload sizes="100vw" className="object-cover opacity-30" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-charcoal/40" />
      <div className="container-luxe relative py-40">
        <p className="eyebrow text-gold">Something went wrong</p>
        <h1 className="mt-6 max-w-3xl text-5xl md:text-7xl">This page didn’t load as expected.</h1>
        <p className="mt-6 max-w-lg text-ivory/70">Please try again. If the problem continues, reach us on WhatsApp or email.</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <button
            type="button"
            onClick={reset}
            className="bg-gold px-7 py-4 text-[0.72rem] font-semibold tracking-[0.24em] text-charcoal uppercase transition-colors hover:bg-ivory"
          >
            Try again
          </button>
          <Link
            href="/"
            className="border border-ivory/40 px-7 py-4 text-[0.72rem] font-semibold tracking-[0.24em] text-ivory uppercase transition-colors hover:border-gold hover:bg-gold hover:text-charcoal"
          >
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
