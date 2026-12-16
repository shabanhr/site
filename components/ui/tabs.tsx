"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import type { ComponentProps, CSSProperties } from "react";
import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";

import { cn } from "@/lib/utils";

const EASE = "motion-safe:ease-[cubic-bezier(0.25,1,0.5,1)]";

type TabsRootProps = ComponentProps<typeof TabsPrimitive.Root>;

const TabsFrameContext = createContext<HTMLDivElement | null>(null);

function Tabs({
  className,
  children,
  defaultValue,
  onValueChange,
  value: valueProp,
  ...props
}: TabsRootProps) {
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const isControlled = valueProp !== undefined;
  const value = isControlled ? valueProp : uncontrolledValue;
  const frameRef = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState<HTMLDivElement | null>(null);
  const [height, setHeight] = useState<number | null>(null);
  const handleValueChange = useCallback<
    NonNullable<TabsRootProps["onValueChange"]>
  >(
    (next, details) => {
      if (!isControlled) {
        setUncontrolledValue(next);
      }
      onValueChange?.(next, details);
    },
    [isControlled, onValueChange]
  );

  useLayoutEffect(() => {
    setFrame(frameRef.current);
  }, []);

  useLayoutEffect(() => {
    if (!frame || value === undefined || value === null) {
      return;
    }

    const selector = `[data-slot="tabs-content"][data-value="${CSS.escape(String(value))}"]`;
    const activePanel = () => frame.querySelector<HTMLElement>(selector);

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
  }, [frame, value]);

  const frameStyle =
    height === null
      ? undefined
      : ({ "--tabs-panel-height": `${height}px` } as CSSProperties);

  return (
    <TabsFrameContext.Provider value={frame}>
      <TabsPrimitive.Root
        className={cn("flex flex-col gap-2", className)}
        data-slot="tabs"
        {...props}
        onValueChange={handleValueChange}
        {...(value === undefined ? { defaultValue } : { value })}
      >
        {children}
        <div
          className={cn(
            "relative",
            height !== null &&
              "h-(--tabs-panel-height) overflow-hidden motion-safe:transition-[height] motion-safe:duration-200",
            EASE,
            "motion-reduce:transition-none"
          )}
          data-slot="tabs-panel-frame"
          ref={frameRef}
          style={frameStyle}
        />
      </TabsPrimitive.Root>
    </TabsFrameContext.Provider>
  );
}

function TabsList({
  activateOnFocus = true,
  className,
  children,
  ...props
}: ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      {...props}
      activateOnFocus={activateOnFocus}
      className={cn("relative flex flex-wrap gap-x-5 gap-y-2", className)}
      data-slot="tabs-list"
    >
      {children}
      <TabsPrimitive.Indicator
        className={cn(
          "bg-muted-foreground pointer-events-none absolute bottom-0 left-0 h-px w-(--active-tab-width)",
          "translate-x-(--active-tab-left) -translate-y-(--active-tab-bottom)",
          "motion-safe:data-[activation-direction=left]:transition-[translate,width]",
          "motion-safe:data-[activation-direction=right]:transition-[translate,width]",
          "motion-safe:data-[activation-direction=left]:duration-200",
          "motion-safe:data-[activation-direction=right]:duration-200",
          EASE,
          "motion-reduce:transition-none"
        )}
        data-slot="tabs-indicator"
        renderBeforeHydration
      />
    </TabsPrimitive.List>
  );
}

function TabsTrigger({
  className,
  ...props
}: ComponentProps<typeof TabsPrimitive.Tab>) {
  return (
    <TabsPrimitive.Tab
      {...props}
      className={cn(
        "text-muted-foreground text-sm font-medium",
        "data-active:text-foreground",
        "motion-safe:transition-colors motion-safe:duration-160",
        className
      )}
      data-slot="tabs-trigger"
    />
  );
}

function TabsContent({
  className,
  value,
  ...props
}: ComponentProps<typeof TabsPrimitive.Panel>) {
  const frame = useContext(TabsFrameContext);
  const panel = (
    <TabsPrimitive.Panel
      {...props}
      className={cn(
        "outline-none motion-safe:transition-opacity motion-safe:duration-200",
        EASE,
        "data-ending-style:opacity-0 data-starting-style:opacity-0",
        "data-ending-style:pointer-events-none data-ending-style:absolute data-ending-style:inset-x-0 data-ending-style:top-0 data-ending-style:z-10",
        "motion-reduce:transition-none",
        className
      )}
      data-slot="tabs-content"
      data-value={value}
      value={value}
    />
  );

  if (!frame) {
    return panel;
  }

  return createPortal(panel, frame);
}

export { Tabs, TabsContent, TabsList, TabsTrigger };
