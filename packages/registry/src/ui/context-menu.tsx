"use client";

import { ContextMenu as BaseContextMenu } from "@base-ui/react/context-menu";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export const ContextMenu = BaseContextMenu.Root;
export const ContextMenuTrigger = BaseContextMenu.Trigger;
export const ContextMenuSub = BaseContextMenu.SubmenuRoot;
export const ContextMenuSubTrigger = BaseContextMenu.SubmenuTrigger;

export function ContextMenuContent({ className, ...props }: ComponentProps<typeof BaseContextMenu.Popup>) {
  return <BaseContextMenu.Portal><BaseContextMenu.Positioner className="z-50 outline-none"><BaseContextMenu.Popup data-slot="context-menu-content" className={cn("z-50 min-w-36 rounded-md border bg-popover p-1 text-popover-foreground shadow-md", className)} {...props} /></BaseContextMenu.Positioner></BaseContextMenu.Portal>;
}

export function ContextMenuItem({ className, inset, ...props }: ComponentProps<typeof BaseContextMenu.Item> & { inset?: boolean }) {
  return <BaseContextMenu.Item data-slot="context-menu-item" className={cn("flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none data-[highlighted]:bg-accent data-[disabled]:opacity-50", inset && "ps-8", className)} {...props} />;
}

export function ContextMenuCheckboxItem({ className, children, ...props }: ComponentProps<typeof BaseContextMenu.CheckboxItem>) {
  return <BaseContextMenu.CheckboxItem data-slot="context-menu-checkbox-item" className={cn("relative flex cursor-default items-center rounded-sm py-1.5 ps-8 pe-2 text-sm outline-none data-[highlighted]:bg-accent", className)} {...props}><BaseContextMenu.CheckboxItemIndicator className="absolute start-2">✓</BaseContextMenu.CheckboxItemIndicator>{children}</BaseContextMenu.CheckboxItem>;
}

export function ContextMenuLabel({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("px-2 py-1.5 text-xs font-medium text-muted-foreground", className)} {...props} />;
}

export function ContextMenuSeparator({ className, ...props }: ComponentProps<typeof BaseContextMenu.Separator>) {
  return <BaseContextMenu.Separator className={cn("-mx-1 my-1 h-px bg-border", className)} {...props} />;
}
