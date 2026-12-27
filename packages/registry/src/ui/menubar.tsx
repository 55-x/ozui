"use client";

import { Menubar as BaseMenubar } from "@base-ui/react/menubar";
import { Menu as BaseMenu } from "@base-ui/react/menu";
import type { ComponentProps } from "react";

import { DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export function Menubar({ className, ...props }: ComponentProps<typeof BaseMenubar>) {
  return <BaseMenubar data-slot="menubar" className={cn("flex h-10 items-center gap-1 rounded-md border bg-background p-1", className)} {...props} />;
}

export const MenubarMenu = BaseMenu.Root;

export function MenubarTrigger({ className, ...props }: ComponentProps<typeof BaseMenu.Trigger>) {
  return <BaseMenu.Trigger data-slot="menubar-trigger" className={cn("rounded-sm px-3 py-1.5 text-sm font-medium outline-none hover:bg-accent data-[popup-open]:bg-accent focus-visible:ring-2 focus-visible:ring-ring", className)} {...props} />;
}

export function MenubarContent(props: ComponentProps<typeof DropdownMenuContent>) {
  return <DropdownMenuContent {...props} />;
}

export function MenubarItem(props: ComponentProps<typeof DropdownMenuItem>) {
  return <DropdownMenuItem {...props} />;
}

export function MenubarSeparator({ className, ...props }: ComponentProps<typeof BaseMenu.Separator>) {
  return <BaseMenu.Separator className={cn("-mx-1 my-1 h-px bg-border", className)} {...props} />;
}
