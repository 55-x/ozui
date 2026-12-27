"use client";

import { Select as BaseSelect } from "@base-ui/react/select";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export const Select = BaseSelect.Root;
export const SelectValue = BaseSelect.Value;
export const SelectGroup = BaseSelect.Group;

export function SelectTrigger({ className, children, ...props }: ComponentProps<typeof BaseSelect.Trigger>) {
  return <BaseSelect.Trigger data-slot="select-trigger" className={cn("flex h-9 w-full items-center justify-between gap-2 rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50", className)} {...props}>{children}<BaseSelect.Icon aria-hidden="true">⌄</BaseSelect.Icon></BaseSelect.Trigger>;
}

export function SelectContent({ className, side = "bottom", align = "start", sideOffset = 4, ...props }: ComponentProps<typeof BaseSelect.Popup> & { side?: "top" | "bottom"; align?: "start" | "center" | "end"; sideOffset?: number }) {
  return <BaseSelect.Portal><BaseSelect.Positioner side={side} align={align} sideOffset={sideOffset} className="z-50 outline-none"><BaseSelect.Popup data-slot="select-content" className={cn("max-h-72 min-w-[var(--anchor-width)] overflow-auto rounded-md border bg-popover p-1 text-popover-foreground shadow-md", className)} {...props} /></BaseSelect.Positioner></BaseSelect.Portal>;
}

export function SelectItem({ className, children, ...props }: ComponentProps<typeof BaseSelect.Item>) {
  return <BaseSelect.Item data-slot="select-item" className={cn("relative flex cursor-default items-center rounded-sm py-1.5 ps-8 pe-2 text-sm outline-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className)} {...props}><BaseSelect.ItemIndicator className="absolute start-2">✓</BaseSelect.ItemIndicator><BaseSelect.ItemText>{children}</BaseSelect.ItemText></BaseSelect.Item>;
}

export function SelectLabel({ className, ...props }: ComponentProps<typeof BaseSelect.Label>) {
  return <BaseSelect.Label className={cn("px-2 py-1.5 text-xs font-medium text-muted-foreground", className)} {...props} />;
}

export function SelectSeparator({ className, ...props }: ComponentProps<typeof BaseSelect.Separator>) {
  return <BaseSelect.Separator className={cn("-mx-1 my-1 h-px bg-border", className)} {...props} />;
}
