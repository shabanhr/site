"use client";

import { Tabs } from "@base-ui/react/tabs";
import { cn } from "cn";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { FocusEvent, KeyboardEvent, PointerEvent } from "react";
import { useCallback, useState } from "react";

const navItems = [
  { href: "/about", label: "About" },
  { href: "/writing", label: "Writing" },
  { href: "/facts", label: "Facts" },
];

const EASE = "motion-safe:ease-[cubic-bezier(0.25,1,0.5,1)]";

function linkPath(target: EventTarget | null) {
  return target instanceof HTMLAnchorElement ? target.pathname : null;
}

export function SiteNav() {
  const pathname = usePathname();
  const [hovered, setHovered] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);
  const current = navItems.find(
    ({ href }) => pathname === href || pathname.startsWith(`${href}/`)
  );
  const currentType = current?.href === pathname ? "page" : "location";
  const highlighted = hovered ?? focused ?? current?.href ?? null;

  const clearHover = useCallback(() => setHovered(null), []);

  const onPointerEnter = useCallback(
    (event: PointerEvent<HTMLButtonElement>) => {
      if (event.pointerType === "touch") {
        return;
      }
      setHovered(linkPath(event.currentTarget));
    },
    []
  );
  const onFocus = useCallback((event: FocusEvent<HTMLButtonElement>) => {
    if (!event.currentTarget.matches(":focus-visible")) {
      setFocused(null);
      return;
    }
    setHovered(null);
    setFocused(linkPath(event.currentTarget));
  }, []);
  const onBlur = useCallback((event: FocusEvent<HTMLButtonElement>) => {
    const next = event.relatedTarget;
    const nav = event.currentTarget.closest("nav");
    if (next instanceof Node && nav?.contains(next)) {
      return;
    }
    setFocused(null);
  }, []);
  const keepLinkKeys = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>) => {
      if (
        event.key === "Home" ||
        event.key === "End" ||
        event.key.startsWith("Arrow")
      ) {
        event.stopPropagation();
      }
    },
    []
  );

  return (
    <nav aria-label="Main navigation" onPointerLeave={clearHover}>
      <Tabs.Root value={highlighted}>
        <Tabs.List
          activateOnFocus={false}
          className="relative isolate flex items-center"
          role="presentation"
        >
          <Tabs.Indicator
            className={cn(
              "bg-muted pointer-events-none absolute top-0 left-0 -z-1 h-(--active-tab-height) w-(--active-tab-width) rounded",
              "translate-x-(--active-tab-left) translate-y-(--active-tab-top)",
              "motion-safe:data-[activation-direction=left]:transition-[translate,width]",
              "motion-safe:data-[activation-direction=right]:transition-[translate,width]",
              "motion-safe:data-[activation-direction=left]:duration-200",
              "motion-safe:data-[activation-direction=right]:duration-200",
              EASE,
              "motion-reduce:transition-none"
            )}
            renderBeforeHydration
          />
          {navItems.map((item) => (
            <Tabs.Tab
              aria-controls={undefined}
              aria-selected={undefined}
              className={cn(
                "text-muted-foreground relative rounded px-2.5 py-1 text-sm font-medium",
                "hover:text-foreground focus-visible:text-foreground aria-[current]:text-foreground data-active:text-foreground",
                "motion-safe:transition-colors motion-safe:duration-160",
                "before:absolute before:inset-x-0 before:-inset-y-1.5"
              )}
              key={item.href}
              nativeButton={false}
              onBlur={onBlur}
              onFocus={onFocus}
              onKeyDown={keepLinkKeys}
              onPointerEnter={onPointerEnter}
              render={
                <Link
                  aria-current={
                    current?.href === item.href ? currentType : undefined
                  }
                  href={item.href}
                />
              }
              role={undefined}
              tabIndex={0}
              value={item.href}
            >
              {item.label}
            </Tabs.Tab>
          ))}
        </Tabs.List>
      </Tabs.Root>
    </nav>
  );
}
