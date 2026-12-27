"use client";

import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
import type { ComponentProps } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const AlertDialog = BaseAlertDialog.Root;
export const AlertDialogTrigger = BaseAlertDialog.Trigger;

export function AlertDialogCancel({ className, children, ...props }: ComponentProps<typeof Button>) {
  return <BaseAlertDialog.Close render={<Button variant="outline" className={className} {...props} />}>{children}</BaseAlertDialog.Close>;
}

export function AlertDialogAction({ className, children, ...props }: ComponentProps<typeof Button>) {
  return <BaseAlertDialog.Close render={<Button className={className} {...props} />}>{children}</BaseAlertDialog.Close>;
}

export function AlertDialogContent({ className, ...props }: ComponentProps<typeof BaseAlertDialog.Popup>) {
  return <BaseAlertDialog.Portal><BaseAlertDialog.Backdrop className="fixed inset-0 z-50 bg-black/50" /><BaseAlertDialog.Viewport className="fixed inset-0 z-50 flex items-center justify-center p-4"><BaseAlertDialog.Popup data-slot="alert-dialog-content" className={cn("grid w-full max-w-md gap-4 rounded-lg border bg-card p-6 text-card-foreground shadow-xl outline-none", className)} {...props} /></BaseAlertDialog.Viewport></BaseAlertDialog.Portal>;
}

export function AlertDialogHeader({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("flex flex-col gap-2 text-start", className)} {...props} />;
}

export function AlertDialogFooter({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)} {...props} />;
}

export function AlertDialogTitle({ className, ...props }: ComponentProps<typeof BaseAlertDialog.Title>) {
  return <BaseAlertDialog.Title className={cn("text-lg font-semibold", className)} {...props} />;
}

export function AlertDialogDescription({ className, ...props }: ComponentProps<typeof BaseAlertDialog.Description>) {
  return <BaseAlertDialog.Description className={cn("text-sm text-muted-foreground", className)} {...props} />;
}

