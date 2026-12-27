"use client";

import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function ScrollArea({ className, ...props }: ComponentProps<typeof BaseScrollArea.Root>) {
  return <BaseScrollArea.Root data-slot="scroll-area" className={cn("relative overflow-hidden", className)} {...props} />;
}

export function ScrollAreaViewport({ className, ...props }: ComponentProps<typeof BaseScrollArea.Viewport>) {
  return <BaseScrollArea.Viewport data-slot="scroll-area-viewport" className={cn("size-full rounded-[inherit] outline-none focus-visible:ring-2 focus-visible:ring-ring", className)} {...props} />;
}

export function ScrollBar({ className, orientation = "vertical", ...props }: ComponentProps<typeof BaseScrollArea.Scrollbar>) {
  return <BaseScrollArea.Scrollbar data-slot="scroll-area-scrollbar" orientation={orientation} className={cn("flex touch-none select-none p-0.5 transition-colors", orientation === "vertical" ? "h-full w-2.5 border-s border-s-transparent" : "h-2.5 flex-col border-t border-t-transparent", className)} {...props}><BaseScrollArea.Thumb className="relative flex-1 rounded-full bg-border" /></BaseScrollArea.Scrollbar>;
}
