"use client";

import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export const Drawer = BaseDrawer.Root;
export const DrawerTrigger = BaseDrawer.Trigger;
export const DrawerClose = BaseDrawer.Close;

export function DrawerContent({ className, children, ...props }: ComponentProps<typeof BaseDrawer.Popup>) {
  return <BaseDrawer.Portal><BaseDrawer.Backdrop className="fixed inset-0 z-50 bg-black/50" /><BaseDrawer.Viewport className="fixed inset-0 z-50 flex items-end justify-center"><BaseDrawer.Popup data-slot="drawer-content" className={cn("max-h-[90vh] w-full max-w-lg overflow-hidden rounded-t-xl border bg-background text-foreground shadow-xl outline-none", className)} {...props}><BaseDrawer.Content className="flex max-h-[90vh] flex-col overflow-y-auto p-6">{children}</BaseDrawer.Content></BaseDrawer.Popup></BaseDrawer.Viewport></BaseDrawer.Portal>;
}

export function DrawerHandle({ className, ...props }: ComponentProps<"div">) {
  return <div aria-hidden="true" className={cn("mx-auto mb-4 h-1.5 w-12 rounded-full bg-muted", className)} {...props} />;
}

export function DrawerHeader({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("flex flex-col gap-2 text-center sm:text-start", className)} {...props} />;
}

export function DrawerFooter({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)} {...props} />;
}

export function DrawerTitle({ className, ...props }: ComponentProps<typeof BaseDrawer.Title>) {
  return <BaseDrawer.Title className={cn("text-lg font-semibold", className)} {...props} />;
}

export function DrawerDescription({ className, ...props }: ComponentProps<typeof BaseDrawer.Description>) {
  return <BaseDrawer.Description className={cn("text-sm text-muted-foreground", className)} {...props} />;
}
