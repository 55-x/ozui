"use client";

import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export const TooltipProvider = BaseTooltip.Provider;
export const Tooltip = BaseTooltip.Root;
export const TooltipTrigger = BaseTooltip.Trigger;

export function TooltipContent({ className, side = "top", sideOffset = 6, ...props }: ComponentProps<typeof BaseTooltip.Popup> & { side?: "top" | "bottom" | "left" | "right"; sideOffset?: number }) {
  return <BaseTooltip.Portal><BaseTooltip.Positioner side={side} sideOffset={sideOffset} className="z-50 outline-none"><BaseTooltip.Popup data-slot="tooltip-content" className={cn("z-50 max-w-xs rounded-md bg-foreground px-3 py-1.5 text-xs text-background shadow-md", className)} {...props} /></BaseTooltip.Positioner></BaseTooltip.Portal>;
}
