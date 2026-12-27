"use client";

import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type { ComponentProps } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Sheet = BaseDialog.Root;
export const SheetTrigger = BaseDialog.Trigger;
export const SheetClose = BaseDialog.Close;

export function SheetContent({ className, side = "end", showCloseButton = true, children, ...props }: ComponentProps<typeof BaseDialog.Popup> & { side?: "start" | "end" | "top" | "bottom"; showCloseButton?: boolean }) {
  const sideClass = side === "start" ? "inset-y-0 start-0 h-full w-3/4 border-e sm:max-w-sm" : side === "end" ? "inset-y-0 end-0 h-full w-3/4 border-s sm:max-w-sm" : side === "top" ? "inset-x-0 top-0 border-b" : "inset-x-0 bottom-0 border-t";
  return <BaseDialog.Portal><BaseDialog.Backdrop className="fixed inset-0 z-50 bg-black/50" /><BaseDialog.Popup data-slot="sheet-content" data-side={side} className={cn("fixed z-50 flex flex-col gap-4 bg-background p-6 text-foreground shadow-xl outline-none", sideClass, className)} {...props}>{children}{showCloseButton && <BaseDialog.Close render={<Button variant="ghost" size="sm" aria-label="Close sheet" className="absolute end-3 top-3" />}>Close</BaseDialog.Close>}</BaseDialog.Popup></BaseDialog.Portal>;
}

export function SheetHeader({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("flex flex-col gap-2 text-start", className)} {...props} />;
}

export function SheetFooter({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mt-auto flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)} {...props} />;
}

export function SheetTitle({ className, ...props }: ComponentProps<typeof BaseDialog.Title>) {
  return <BaseDialog.Title className={cn("text-lg font-semibold", className)} {...props} />;
}

export function SheetDescription({ className, ...props }: ComponentProps<typeof BaseDialog.Description>) {
  return <BaseDialog.Description className={cn("text-sm text-muted-foreground", className)} {...props} />;
}
