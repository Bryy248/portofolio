"use client";

import * as m from "motion/react-m";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { homeSections, type HomeSectionId } from "@/lib/site";

const useActiveSection = (enabled: boolean) => {
  const [active, setActive] = useState<HomeSectionId | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const elements = homeSections
      .map(({ id }) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    // A thin band just below the header decides which section is "current".
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(visible.target.id as HomeSectionId);
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [enabled]);

  return enabled ? active : null;
};

export const SiteHeader = () => {
  const isHome = usePathname() === "/";
  const active = useActiveSection(isHome);
  const menuRef = useRef<HTMLUListElement>(null);

  const closeMenu = () => {
    if (menuRef.current?.matches(":popover-open")) menuRef.current.hidePopover();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-300 items-center justify-between gap-6 px-4 sm:px-6">
        <Link href="/" className="flex min-h-11 items-center gap-2 font-medium tracking-tight">
          <span aria-hidden="true" className="grid size-7 place-items-center rounded-lg bg-ink text-xs text-paper">
            BC
          </span>
          Brian Chang
        </Link>

        <nav aria-label="Primary">
          <button
            type="button"
            popoverTarget="site-menu"
            aria-controls="site-menu"
            className="flex min-h-11 items-center gap-2 rounded-full px-3 text-sm md:hidden"
          >
            <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor">
              <path d="M3 6h14M3 10h14M3 14h14" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            Menu
          </button>

          {/* One list: a slide-in popover below md, an inline row from md up. */}
          <ul
            ref={menuRef}
            id="site-menu"
            popover="auto"
            className={cn(
              "site-menu fixed inset-y-0 right-0 left-auto m-0 h-dvh w-80 max-w-4/5 flex-col gap-1 border-l border-line bg-surface p-6 pt-20 text-lg text-ink shadow-xl open:flex",
              "md:static md:flex md:h-auto md:w-auto md:max-w-none md:overflow-visible md:translate-none md:flex-row md:items-center md:gap-1 md:border-0 md:bg-transparent md:p-0 md:text-sm md:opacity-100 md:shadow-none",
            )}
          >
            {homeSections.map(({ id, label }) => (
              <li key={id} className="relative">
                <Link
                  href={`/#${id}`}
                  onClick={closeMenu}
                  aria-current={active === id ? "location" : undefined}
                  className={cn(
                    "relative isolate flex min-h-11 items-center rounded-full px-3 whitespace-nowrap text-muted transition-colors hover:text-ink",
                    active === id && "text-ink",
                  )}
                >
                  {active === id && (
                    <m.span
                      layoutId="nav-indicator"
                      aria-hidden="true"
                      className="absolute inset-x-1 inset-y-1.5 -z-10 rounded-full bg-accent-soft max-md:inset-x-0"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    />
                  )}
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};
