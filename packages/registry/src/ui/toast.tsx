"use client";

import { Toast as BaseToast } from "@base-ui/react/toast";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export const createToastManager = BaseToast.createToastManager;
export const useToastManager = BaseToast.useToastManager;
export const ToastProvider = BaseToast.Provider;
export const Toast = BaseToast.Root;
export const ToastTitle = BaseToast.Title;
export const ToastDescription = BaseToast.Description;

export function Toaster({ className, ...props }: ComponentProps<typeof BaseToast.Viewport>) {
  const { toasts } = useToastManager();
  return <BaseToast.Viewport data-slot="toaster" className={cn("fixed end-0 top-0 z-50 flex w-full flex-col gap-2 p-4 sm:max-w-sm", className)} {...props}>{toasts.map((toast) => <BaseToast.Positioner key={toast.id} toast={toast}><BaseToast.Root toast={toast} className="rounded-lg border bg-card p-4 text-card-foreground shadow-lg"><BaseToast.Content className="grid gap-1 pe-8"><BaseToast.Title className="text-sm font-semibold" /><BaseToast.Description className="text-sm text-muted-foreground" /></BaseToast.Content><BaseToast.Close className="absolute end-3 top-3 rounded-sm p-1 text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring" aria-label="Dismiss notification">×</BaseToast.Close></BaseToast.Root></BaseToast.Positioner>)}</BaseToast.Viewport>;
}
