"use client";

import { cn } from "cn";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { FocusEvent, PointerEvent } from "react";
import { useCallback, useLayoutEffect, useRef, useState } from "react";

const navItems = [
  { href: "/about", label: "About" },
  { href: "/writing", label: "Writing" },
  { href: "/facts", label: "Facts" },
];

export function SiteNav() {
  const pathname = usePathname();
  const [hovered, setHovered] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);
  const current = navItems.find(
    ({ href }) => pathname === href || pathname.startsWith(`${href}/`)
  );
  const currentType = current?.href === pathname ? "page" : "location";
  const highlighted = hovered ?? focused ?? current?.href;
  const linkRef = useRef<HTMLAnchorElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);

  const handlePointerEnter = useCallback(
    (event: PointerEvent<HTMLAnchorElement>) => {
      if (event.pointerType !== "touch") {
        setHovered(event.currentTarget.pathname);
      }
    },
    []
  );
  const handlePointerLeave = useCallback(() => setHovered(null), []);

  const handleFocus = useCallback((event: FocusEvent<HTMLAnchorElement>) => {
    if (!event.currentTarget.matches(":focus-visible")) {
      setFocused(null);
      return;
    }
    setHovered(null);
    setFocused(event.currentTarget.pathname);
  }, []);
  const handleBlur = useCallback((event: FocusEvent<HTMLAnchorElement>) => {
    const next = event.relatedTarget;
    const nav = event.currentTarget.parentElement;
    if (next instanceof Node && nav?.contains(next)) {
      return;
    }
    setFocused(null);
  }, []);

  useLayoutEffect(() => {
    const pill = pillRef.current;
    const link = linkRef.current;
    if (!pill) {
      return;
    }
    if (!(highlighted && link)) {
      pill.removeAttribute("data-visible");
      return;
    }

    // Fade in at the first link, then slide between links.
    pill.toggleAttribute("data-moving", pill.hasAttribute("data-visible"));
    const position = () => {
      pill.style.translate = `${link.offsetLeft}px`;
      pill.style.width = `${link.offsetWidth}px`;
    };
    position();
    pill.setAttribute("data-visible", "");

    const observer = new ResizeObserver(position);
    observer.observe(link);
    if (link.parentElement) {
      observer.observe(link.parentElement);
    }
    return () => observer.disconnect();
  }, [highlighted]);

  return (
    <nav
      aria-label="Main navigation"
      className="relative isolate flex items-center"
      onPointerLeave={handlePointerLeave}
    >
      <span
        aria-hidden="true"
        className={cn(
          "bg-muted pointer-events-none absolute inset-y-0 left-0 -z-1 rounded opacity-0 data-visible:opacity-100",
          "motion-safe:transition-opacity motion-safe:duration-120",
          "motion-safe:data-moving:transition-[translate,width,opacity]",
          "motion-safe:data-moving:duration-[200ms,200ms,120ms]",
          "motion-safe:data-moving:ease-[cubic-bezier(0.25,1,0.5,1)]"
        )}
        ref={pillRef}
      />
      {navItems.map((item) => (
        <Link
          aria-current={current === item ? currentType : undefined}
          className={cn(
            "text-muted-foreground relative rounded px-2.5 py-1 text-sm font-medium",
            "hover:text-foreground focus-visible:text-foreground aria-[current]:text-foreground",
            "motion-safe:transition-colors motion-safe:duration-160",
            // expanded hit area
            "before:absolute before:inset-x-0 before:-inset-y-1.5"
          )}
          href={item.href}
          key={item.href}
          onBlur={handleBlur}
          onFocus={handleFocus}
          onPointerEnter={handlePointerEnter}
          ref={highlighted === item.href ? linkRef : undefined}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
