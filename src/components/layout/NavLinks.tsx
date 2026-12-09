"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { mainNav } from "@/config/navigation";
import { cn } from "@/lib/utils";

type Props = { className?: string; linkClassName?: string; onNavigate?: () => void };

function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

function Links({ pathname, className, linkClassName, onNavigate }: Props & { pathname: string | null }) {
  return (
    <ul className={className}>
      {mainNav.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn("group relative inline-block py-2", linkClassName)}
            >
              {item.label}
              <span
                aria-hidden
                className={cn(
                  "absolute -bottom-0.5 left-0 h-px bg-gold transition-all duration-500 ease-(--ease-luxe)",
                  active ? "w-full" : "w-0 group-hover:w-full",
                )}
              />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function ActiveLinks(props: Props) {
  const pathname = usePathname();
  return <Links pathname={pathname} {...props} />;
}

/** Pathname is read inside Suspense so the shared layout can be prerendered. */
export function NavLinks(props: Props) {
  return (
    <Suspense fallback={<Links pathname={null} {...props} />}>
      <ActiveLinks {...props} />
    </Suspense>
  );
}
