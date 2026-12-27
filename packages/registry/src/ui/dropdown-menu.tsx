"use client";

import { Menu as BaseMenu } from "@base-ui/react/menu";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export const DropdownMenu = BaseMenu.Root;
export const DropdownMenuTrigger = BaseMenu.Trigger;
export const DropdownMenuSub = BaseMenu.SubmenuRoot;
export const DropdownMenuSubTrigger = BaseMenu.SubmenuTrigger;

export function DropdownMenuContent({ className, side = "bottom", align = "start", sideOffset = 4, ...props }: ComponentProps<typeof BaseMenu.Popup> & { side?: "top" | "bottom" | "left" | "right"; align?: "start" | "center" | "end"; sideOffset?: number }) {
  return <BaseMenu.Portal><BaseMenu.Positioner side={side} align={align} sideOffset={sideOffset} className="z-50 outline-none"><BaseMenu.Popup data-slot="dropdown-menu-content" className={cn("z-50 min-w-32 overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md", className)} {...props} /></BaseMenu.Positioner></BaseMenu.Portal>;
}

export function DropdownMenuItem({ className, inset, ...props }: ComponentProps<typeof BaseMenu.Item> & { inset?: boolean }) {
  return <BaseMenu.Item data-slot="dropdown-menu-item" className={cn("relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", inset && "ps-8", className)} {...props} />;
}

export function DropdownMenuCheckboxItem({ className, children, ...props }: ComponentProps<typeof BaseMenu.CheckboxItem>) {
  return <BaseMenu.CheckboxItem data-slot="dropdown-menu-checkbox-item" className={cn("relative flex cursor-default items-center rounded-sm py-1.5 ps-8 pe-2 text-sm outline-none data-[highlighted]:bg-accent data-[disabled]:opacity-50", className)} {...props}><BaseMenu.CheckboxItemIndicator className="absolute start-2">✓</BaseMenu.CheckboxItemIndicator>{children}</BaseMenu.CheckboxItem>;
}

export function DropdownMenuRadioGroup(props: ComponentProps<typeof BaseMenu.RadioGroup>) {
  return <BaseMenu.RadioGroup {...props} />;
}

export function DropdownMenuRadioItem({ className, children, ...props }: ComponentProps<typeof BaseMenu.RadioItem>) {
  return <BaseMenu.RadioItem data-slot="dropdown-menu-radio-item" className={cn("relative flex cursor-default items-center rounded-sm py-1.5 ps-8 pe-2 text-sm outline-none data-[highlighted]:bg-accent data-[disabled]:opacity-50", className)} {...props}><BaseMenu.RadioItemIndicator className="absolute start-2">●</BaseMenu.RadioItemIndicator>{children}</BaseMenu.RadioItem>;
}

export function DropdownMenuLabel({ className, inset, ...props }: ComponentProps<"div"> & { inset?: boolean }) {
  return <div data-slot="dropdown-menu-label" className={cn("px-2 py-1.5 text-xs font-medium text-muted-foreground", inset && "ps-8", className)} {...props} />;
}

export function DropdownMenuSeparator({ className, ...props }: ComponentProps<typeof BaseMenu.Separator>) {
  return <BaseMenu.Separator data-slot="dropdown-menu-separator" className={cn("-mx-1 my-1 h-px bg-border", className)} {...props} />;
}
