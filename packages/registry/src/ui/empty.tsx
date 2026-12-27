import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function Empty({ className, ...props }: ComponentProps<"section">) {
  return <section data-slot="empty" className={cn("flex min-h-48 flex-col items-center justify-center gap-5 rounded-lg p-6 text-center", className)} {...props} />;
}

export function EmptyHeader({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="empty-header" className={cn("flex max-w-sm flex-col items-center gap-2", className)} {...props} />;
}

export function EmptyMedia({ className, variant = "icon", ...props }: ComponentProps<"div"> & { variant?: "icon" | "default" }) {
  return <div data-slot="empty-media" className={cn("mb-1 flex items-center justify-center", variant === "icon" && "size-10 rounded-lg bg-muted text-muted-foreground [&_svg]:size-5", className)} {...props} />;
}

export function EmptyTitle({ className, ...props }: ComponentProps<"h3">) {
  return <h3 data-slot="empty-title" className={cn("text-lg font-semibold", className)} {...props} />;
}

export function EmptyDescription({ className, ...props }: ComponentProps<"p">) {
  return <p data-slot="empty-description" className={cn("text-sm text-muted-foreground [&>a]:underline [&>a]:underline-offset-4", className)} {...props} />;
}

export function EmptyContent({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="empty-content" className={cn("flex items-center gap-2", className)} {...props} />;
}
