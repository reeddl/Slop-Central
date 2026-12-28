"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SECTIONS } from "./sections";

export function NavLinks({ user }: { user: { name: string; avatarUrl: string | null } | null }) {
  const pathname = usePathname();
  const onProfile = pathname === "/profile";
  return (
    <nav aria-label="Sections" className="ml-auto flex min-w-0 items-center gap-1 sm:gap-2">
      <div className="flex min-w-0 items-center gap-1 overflow-x-auto sm:gap-2">
        {SECTIONS.map((s) => {
          const active = pathname === s.href || pathname.startsWith(s.href + "/");
          return (
            <Link
              key={s.href}
              href={s.href}
              aria-current={active ? "page" : undefined}
              className={`whitespace-nowrap rounded-full border-2 px-3 py-1.5 font-display text-sm font-bold sm:text-base ${
                active ? "border-ink bg-mustard shadow-sticker-sm" : "border-transparent hover:border-ink"
              } ${s.open ? "" : "text-ink-soft"}`}
            >
              {s.label}
              {!s.open && (
                <span className="ml-1 hidden rounded-full bg-ink px-1.5 py-0.5 align-middle text-[10px] font-bold uppercase tracking-wide text-paper lg:inline">
                  Soon
                </span>
              )}
            </Link>
          );
        })}
      </div>
      <Link
        href="/profile"
        aria-current={onProfile ? "page" : undefined}
        className={`flex shrink-0 items-center gap-2 rounded-full border-2 border-ink px-1 py-1 font-display text-sm font-bold sm:pr-3 ${
          onProfile ? "bg-mustard shadow-sticker-sm" : "bg-paper hover:bg-cream"
        }`}
      >
        {user?.avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={user.avatarUrl} alt="" className="size-7 rounded-full object-cover" />
        ) : (
          <span className="flex size-7 items-center justify-center rounded-full bg-ink text-paper" aria-hidden>
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8z" />
            </svg>
          </span>
        )}
        <span className="hidden sm:inline">{user ? "Profile" : "Sign in"}</span>
      </Link>
    </nav>
  );
}
