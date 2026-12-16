"use client";

import { Tabs } from "@base-ui/react/tabs";
import { cn } from "cn";
import Link from "next/link";
import type { CSSProperties } from "react";
import { useCallback, useLayoutEffect, useRef, useState } from "react";

const CATEGORIES = [
  "Frontend",
  "Backend",
  "Workflow & AI",
  "Personal",
] as const;

type Category = (typeof CATEGORIES)[number];

interface StackItem {
  description: string;
  name: string;
  url: string;
}

const STACK: Record<Category, StackItem[]> = {
  Frontend: [
    {
      name: "React",
      description: "Interfaces, built from components.",
      url: "https://react.dev",
    },
    {
      name: "Next.js",
      description: "The React framework.",
      url: "https://nextjs.org",
    },
    {
      name: "Tailwind CSS",
      description: "Styling in the markup.",
      url: "https://tailwindcss.com",
    },
    {
      name: "shadcn/ui",
      description: "Components I copy in and own.",
      url: "https://ui.shadcn.com",
    },
    {
      name: "UI SDK",
      description: "Unstyled components and behaviors.",
      url: "https://ui-sdk.dev",
    },
    {
      name: "Motion",
      description: "Animation for the interface.",
      url: "https://motion.dev",
    },
  ],
  Backend: [
    {
      name: "Node.js",
      description: "JavaScript on the server.",
      url: "https://nodejs.org",
    },
    {
      name: "Bun",
      description: "Runtime and package manager.",
      url: "https://bun.sh",
    },
    {
      name: "PostgreSQL",
      description: "The database.",
      url: "https://www.postgresql.org",
    },
    {
      name: "Drizzle ORM",
      description: "Type-safe SQL.",
      url: "https://orm.drizzle.team",
    },
    {
      name: "S3",
      description: "Object storage.",
      url: "https://aws.amazon.com/s3/",
    },
  ],
  "Workflow & AI": [
    {
      name: "Claude",
      description: "The model I write with.",
      url: "https://claude.ai",
    },
    {
      name: "Cursor",
      description: "The editor I build in.",
      url: "https://cursor.com",
    },
    {
      name: "Git",
      description: "Version control.",
      url: "https://git-scm.com",
    },
    {
      name: "GitHub",
      description: "Where the code lives.",
      url: "https://github.com",
    },
    {
      name: "Vercel",
      description: "Where it ships.",
      url: "https://vercel.com",
    },
  ],
  Personal: [
    {
      name: "Hevy",
      description: "Workouts and lifting logs.",
      url: "https://www.hevyapp.com",
    },
    {
      name: "Finqalab",
      description: "Stocks, from Pakistan.",
      url: "https://finqalab.com",
    },
    {
      name: "Grok Bot",
      description: "The other model in the chat.",
      url: "https://grok.com/product/bot",
    },
    {
      name: "MyFitnessPal",
      description: "Food and calories.",
      url: "https://www.myfitnesspal.com",
    },
    {
      name: "YouTube Music",
      description: "What I listen to.",
      url: "https://music.youtube.com",
    },
  ],
};

const PANEL_EASE = "motion-safe:ease-[cubic-bezier(0.25,1,0.5,1)]";

function isCategory(value: unknown): value is Category {
  return CATEGORIES.some((category) => category === value);
}

export function Stack() {
  const [category, setCategory] = useState<Category>("Frontend");
  const frameRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | null>(null);

  const onValueChange = useCallback((next: unknown) => {
    if (isCategory(next)) {
      setCategory(next);
    }
  }, []);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame) {
      return;
    }

    const activePanel = () =>
      frame.querySelector<HTMLElement>(`[data-category="${category}"]`);

    let observer: ResizeObserver | undefined;
    const frameId = window.requestAnimationFrame(() => {
      const panel = activePanel();
      if (!panel) {
        return;
      }
      setHeight(panel.offsetHeight);
      observer = new ResizeObserver(() => {
        const current = activePanel();
        if (current) {
          setHeight(current.offsetHeight);
        }
      });
      observer.observe(panel);
    });

    return () => {
      window.cancelAnimationFrame(frameId);
      observer?.disconnect();
    };
  }, [category]);

  const frameStyle =
    height === null
      ? undefined
      : ({ "--stack-panel-height": `${height}px` } as CSSProperties);

  return (
    <div className="cpx flex flex-col gap-8">
      <h2 className="font-heading font-medium tracking-wide">Stack</h2>
      <Tabs.Root
        className="flex flex-col gap-7"
        onValueChange={onValueChange}
        value={category}
      >
        <Tabs.List
          activateOnFocus
          aria-label="Tools by category"
          className="relative flex flex-wrap gap-x-5 gap-y-2"
        >
          {CATEGORIES.map((name) => (
            <Tabs.Tab
              className={cn(
                "text-muted-foreground text-sm font-medium",
                "data-active:text-foreground",
                "motion-safe:transition-colors motion-safe:duration-160"
              )}
              key={name}
              value={name}
            >
              {name}
            </Tabs.Tab>
          ))}
          <Tabs.Indicator
            className={cn(
              "bg-muted-foreground pointer-events-none absolute bottom-0 left-0 h-px w-(--active-tab-width)",
              "translate-x-(--active-tab-left) -translate-y-(--active-tab-bottom)",
              "motion-safe:data-[activation-direction=left]:transition-[translate,width]",
              "motion-safe:data-[activation-direction=right]:transition-[translate,width]",
              "motion-safe:data-[activation-direction=left]:duration-200",
              "motion-safe:data-[activation-direction=right]:duration-200",
              "motion-safe:ease-[cubic-bezier(0.25,1,0.5,1)]",
              "motion-reduce:transition-none"
            )}
            renderBeforeHydration
          />
        </Tabs.List>
        <div
          className={cn(
            "relative",
            height !== null &&
              "h-(--stack-panel-height) overflow-hidden motion-safe:transition-[height] motion-safe:duration-200",
            PANEL_EASE,
            "motion-reduce:transition-none"
          )}
          ref={frameRef}
          style={frameStyle}
        >
          {CATEGORIES.map((name) => (
            <Tabs.Panel
              className={cn(
                "outline-none motion-safe:transition-opacity motion-safe:duration-200",
                PANEL_EASE,
                "data-ending-style:opacity-0 data-starting-style:opacity-0",
                "data-ending-style:pointer-events-none data-ending-style:absolute data-ending-style:inset-x-0 data-ending-style:top-0 data-ending-style:z-10",
                "motion-reduce:transition-none"
              )}
              data-category={name}
              key={name}
              value={name}
            >
              <ul className="grid gap-4">
                {STACK[name].map((item) => (
                  <li
                    className="grid items-baseline gap-0.5 md:grid-cols-[9rem_1fr] md:gap-6"
                    key={item.name}
                  >
                    <Link
                      className="link-underline text-foreground/85 font-heading w-fit"
                      href={item.url}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {item.name}
                    </Link>
                    <span className="text-muted-foreground">
                      {item.description}
                    </span>
                  </li>
                ))}
              </ul>
            </Tabs.Panel>
          ))}
        </div>
      </Tabs.Root>
    </div>
  );
}
