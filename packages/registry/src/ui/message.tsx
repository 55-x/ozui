import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function Message({ className, align = "start", ...props }: ComponentProps<"div"> & { align?: "start" | "end" }) {
  return <div data-slot="message" data-align={align} className={cn("flex w-full items-end gap-3", align === "end" && "flex-row-reverse", className)} {...props} />;
}

export function MessageAvatar({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="message-avatar" className={cn("mb-5 size-8 shrink-0 overflow-hidden rounded-full bg-muted", className)} {...props} />;
}

export function MessageContent({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="message-content" className={cn("flex min-w-0 max-w-[80%] flex-col gap-1", className)} {...props} />;
}

export function MessageHeader({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="message-header" className={cn("flex items-center gap-2 text-xs text-muted-foreground", className)} {...props} />;
}

export function MessageFooter({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="message-footer" className={cn("flex items-center gap-2 text-xs text-muted-foreground", className)} {...props} />;
}

export function MessageGroup({ className, ...props }: ComponentProps<"div">) {
  return <div role="log" aria-live="polite" data-slot="message-group" className={cn("flex flex-col gap-5", className)} {...props} />;
}
