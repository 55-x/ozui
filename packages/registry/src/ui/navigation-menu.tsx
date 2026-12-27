"use client";

import { NavigationMenu as BaseNavigationMenu } from "@base-ui/react/navigation-menu";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function NavigationMenu({ className, ...props }: ComponentProps<typeof BaseNavigationMenu.Root>) {
  return <BaseNavigationMenu.Root data-slot="navigation-menu" className={cn("relative z-10 flex max-w-max items-center", className)} {...props} />;
}

export function NavigationMenuList({ className, ...props }: ComponentProps<typeof BaseNavigationMenu.List>) {
  return <BaseNavigationMenu.List className={cn("flex items-center gap-1", className)} {...props} />;
}

export function NavigationMenuItem({ className, ...props }: ComponentProps<typeof BaseNavigationMenu.Item>) {
  return <BaseNavigationMenu.Item className={cn("relative", className)} {...props} />;
}

export function NavigationMenuTrigger({ className, ...props }: ComponentProps<typeof BaseNavigationMenu.Trigger>) {
  return <BaseNavigationMenu.Trigger className={cn("inline-flex h-9 items-center justify-center rounded-md bg-background px-4 text-sm font-medium outline-none hover:bg-accent data-[popup-open]:bg-accent focus-visible:ring-2 focus-visible:ring-ring", className)} {...props} />;
}

export function NavigationMenuContent({ className, ...props }: ComponentProps<typeof BaseNavigationMenu.Content>) {
  return <BaseNavigationMenu.Content className={cn("absolute start-0 top-full mt-2 w-max min-w-48 rounded-md border bg-popover p-3 text-popover-foreground shadow-md", className)} {...props} />;
}

export function NavigationMenuLink({ className, ...props }: ComponentProps<typeof BaseNavigationMenu.Link>) {
  return <BaseNavigationMenu.Link className={cn("block rounded-sm px-3 py-2 text-sm outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring", className)} {...props} />;
}
