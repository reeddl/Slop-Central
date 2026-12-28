"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SECTIONS } from "./sections";

export function NavLinks() {
  const pathname = usePathname();
  return (
    <nav aria-label="Sections" className="ml-auto flex items-center gap-1 overflow-x-auto sm:gap-2">
      {SECTIONS.map((s) => {
        const active = pathname === s.href || pathname.startsWith(s.href + "/");
        return (
          <Link
            key={s.href}
            href={s.href}
            aria-current={active ? "page" : undefined}
            className={`relative whitespace-nowrap rounded-full border-2 px-3 py-1.5 font-display text-sm font-bold sm:text-base ${
              active ? "border-ink bg-mustard shadow-sticker-sm" : "border-transparent hover:border-ink"
            } ${s.open ? "" : "text-ink-soft"}`}
          >
            {s.label}
            {!s.open && (
              <span className="ml-1 hidden rounded-full bg-ink px-1.5 py-0.5 align-middle text-[10px] font-bold uppercase tracking-wide text-paper sm:inline">
                Soon
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
