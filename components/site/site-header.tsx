"use client";

import * as m from "motion/react-m";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent, type PointerEvent, type RefObject } from "react";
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

type Slot = { left: number; width: number };

// Each tab's position inside the bar, re-measured when fonts load or the bar resizes.
const useTabSlots = (listRef: RefObject<HTMLUListElement | null>) => {
  const [slots, setSlots] = useState<Slot[]>([]);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () =>
      setSlots(
        Array.from(list.querySelectorAll<HTMLElement>("[data-tab]"), (tab) => ({
          left: tab.offsetLeft,
          width: tab.offsetWidth,
        })),
      );
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [listRef]);

  return slots;
};

const DRAG_THRESHOLD = 4;

// Below md the same list is the slide-in menu, where dragging makes no sense.
const isTabBar = () => window.matchMedia("(width >= 48rem)").matches;

const slotIndexAt = (slots: readonly Slot[], x: number) => {
  const index = slots.findIndex((slot) => x < slot.left + slot.width);
  return index === -1 ? slots.length - 1 : index;
};

/** iOS-style tab bar drag: press anywhere on the bar and slide the lens to a tab. */
const useLensDrag = (slots: readonly Slot[], onSelect: (index: number) => void) => {
  const [dragX, setDragX] = useState<number | null>(null);
  const start = useRef<{ x: number; pointerId: number } | null>(null);
  const suppressClick = useRef(false);

  const pointerX = (event: PointerEvent<HTMLUListElement>) =>
    event.clientX - event.currentTarget.getBoundingClientRect().left;

  const onPointerDown = (event: PointerEvent<HTMLUListElement>) => {
    if (!isTabBar() || (event.pointerType === "mouse" && event.button !== 0)) return;
    start.current = { x: event.clientX, pointerId: event.pointerId };
  };

  const onPointerMove = (event: PointerEvent<HTMLUListElement>) => {
    if (!start.current) return;
    if (dragX === null) {
      if (Math.abs(event.clientX - start.current.x) < DRAG_THRESHOLD) return;
      event.currentTarget.setPointerCapture(start.current.pointerId);
    }
    setDragX(pointerX(event));
  };

  const onPointerUp = (event: PointerEvent<HTMLUListElement>) => {
    const wasDragging = dragX !== null;
    start.current = null;
    if (!wasDragging) return;
    // The click that follows a drag lands on the bar, not on a link; swallow it and navigate here instead.
    suppressClick.current = true;
    onSelect(slotIndexAt(slots, pointerX(event)));
    setDragX(null);
  };

  const onPointerCancel = () => {
    start.current = null;
    setDragX(null);
  };

  const onClickCapture = (event: MouseEvent) => {
    if (!suppressClick.current) return;
    suppressClick.current = false;
    event.preventDefault();
    event.stopPropagation();
  };

  return { dragX, handlers: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel, onClickCapture } };
};

const lensSpring = { type: "spring", stiffness: 420, damping: 34 } as const;
const followSpring = { type: "spring", stiffness: 900, damping: 50 } as const;

export const SiteHeader = () => {
  const router = useRouter();
  const isHome = usePathname() === "/";
  const active = useActiveSection(isHome);
  const menuRef = useRef<HTMLUListElement>(null);
  const slots = useTabSlots(menuRef);
  const [pending, setPending] = useState<HomeSectionId | null>(null);

  // A tab picked by dragging stays lit until the scroll reaches its section.
  if (pending && pending === active) setPending(null);
  const current = pending ?? active;

  const { dragX, handlers } = useLensDrag(slots, (index) => {
    const id = homeSections[index].id;
    setPending(id);
    const section = document.getElementById(id);
    if (!section) return router.push(`/#${id}`);
    // On the home page, scroll directly; CSS scroll-behavior and scroll-padding still apply.
    section.scrollIntoView();
    history.pushState(null, "", `#${id}`);
  });

  const closeMenu = () => {
    if (menuRef.current?.matches(":popover-open")) menuRef.current.hidePopover();
  };

  const activeIndex = homeSections.findIndex(({ id }) => id === current);
  const hoverIndex = dragX === null ? activeIndex : slotIndexAt(slots, dragX);
  const lensSlot = slots[hoverIndex];
  const lens =
    lensSlot &&
    (dragX === null
      ? lensSlot
      : {
          width: lensSlot.width,
          left: Math.min(Math.max(dragX - lensSlot.width / 2, 4), (slots.at(-1)?.left ?? 0) + (slots.at(-1)?.width ?? 0) - lensSlot.width),
        });

  return (
    <header className="sticky top-0 z-40">
      <div className="mx-auto flex h-16 max-w-300 items-center justify-between gap-6 px-4 sm:px-6">
        <Link href="/" className="glass flex min-h-11 items-center gap-2 rounded-full py-1 pr-4 pl-1.5 font-medium tracking-tight">
          <span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-ink text-xs text-paper">
            BC
          </span>
          Brian Chang
        </Link>

        <nav aria-label="Primary">
          <button
            type="button"
            popoverTarget="site-menu"
            aria-controls="site-menu"
            className="glass flex min-h-11 items-center gap-2 rounded-full px-4 text-sm md:hidden"
          >
            <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor">
              <path d="M3 6h14M3 10h14M3 14h14" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            Menu
          </button>

          {/* One list: a slide-in popover below md, a draggable glass tab bar from md up. */}
          <ul
            ref={menuRef}
            id="site-menu"
            popover="auto"
            {...handlers}
            className={cn(
              "site-menu fixed inset-y-0 right-0 left-auto m-0 h-dvh w-80 max-w-4/5 flex-col gap-1 border-l border-line bg-surface p-6 pt-20 text-lg text-ink shadow-xl open:flex",
              "md:glass md:relative md:flex md:h-auto md:w-auto md:max-w-none md:touch-pan-y md:overflow-visible md:translate-none md:flex-row md:items-center md:rounded-full md:p-1 md:text-sm md:opacity-100 md:select-none",
            )}
          >
            {lens && (
              <m.li
                aria-hidden="true"
                className="glass-lens pointer-events-none absolute inset-y-1 left-0 rounded-full max-md:hidden"
                initial={false}
                animate={{ x: lens.left, width: lens.width, scale: dragX === null ? 1 : 1.12 }}
                transition={dragX === null ? lensSpring : followSpring}
              />
            )}
            {homeSections.map(({ id, label }, index) => {
              const lit = dragX === null ? current === id : hoverIndex === index;
              return (
                <li key={id} data-tab className="relative">
                  <Link
                    href={`/#${id}`}
                    onClick={() => {
                      setPending(null);
                      closeMenu();
                    }}
                    draggable={false}
                    aria-current={current === id ? "location" : undefined}
                    className={cn(
                      "relative isolate flex min-h-11 items-center rounded-full px-3 whitespace-nowrap text-muted transition-colors hover:text-ink md:min-h-9 md:px-4",
                      lit && "text-ink",
                    )}
                  >
                    {current === id && (
                      <m.span
                        layoutId="nav-indicator"
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 rounded-full bg-accent-soft md:hidden"
                        transition={lensSpring}
                      />
                    )}
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
};
