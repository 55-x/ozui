"use client";

import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export const HoverCard = BasePreviewCard.Root;
export const HoverCardTrigger = BasePreviewCard.Trigger;

export function HoverCardContent({ className, side = "bottom", sideOffset = 8, ...props }: ComponentProps<typeof BasePreviewCard.Popup> & { side?: "top" | "bottom" | "left" | "right"; sideOffset?: number }) {
  return <BasePreviewCard.Portal><BasePreviewCard.Positioner side={side} sideOffset={sideOffset} className="z-50 outline-none"><BasePreviewCard.Popup data-slot="hover-card-content" className={cn("w-72 rounded-lg border bg-card p-4 text-card-foreground shadow-lg", className)} {...props} /></BasePreviewCard.Positioner></BasePreviewCard.Portal>;
}
