"use client";

import { Popover as BasePopover } from "@base-ui/react/popover";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export const Popover = BasePopover.Root;
export const PopoverTrigger = BasePopover.Trigger;
export const PopoverClose = BasePopover.Close;

export function PopoverContent({ className, side = "bottom", align = "center", sideOffset = 6, ...props }: ComponentProps<typeof BasePopover.Popup> & { side?: "top" | "bottom" | "left" | "right"; align?: "start" | "center" | "end"; sideOffset?: number }) {
  return <BasePopover.Portal><BasePopover.Positioner side={side} align={align} sideOffset={sideOffset} className="z-50 outline-none"><BasePopover.Popup data-slot="popover-content" className={cn("z-50 w-72 rounded-lg border bg-popover p-4 text-popover-foreground shadow-md outline-none", className)} {...props} /></BasePopover.Positioner></BasePopover.Portal>;
}

export function PopoverTitle({ className, ...props }: ComponentProps<typeof BasePopover.Title>) {
  return <BasePopover.Title className={cn("text-sm font-medium", className)} {...props} />;
}

export function PopoverDescription({ className, ...props }: ComponentProps<typeof BasePopover.Description>) {
  return <BasePopover.Description className={cn("mt-1 text-sm text-muted-foreground", className)} {...props} />;
}
