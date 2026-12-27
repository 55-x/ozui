import type { ComponentProps } from "react";

import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export function Item({ className, variant = "default", ...props }: ComponentProps<"div"> & { variant?: "default" | "outline" | "muted" }) {
  return <div data-slot="item" className={cn("flex w-full items-center gap-3 rounded-lg p-3 text-sm", variant === "outline" && "border", variant === "muted" && "bg-muted", className)} {...props} />;
}

export function ItemMedia({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="item-media" className={cn("flex size-9 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground [&_svg]:size-4", className)} {...props} />;
}

export function ItemContent({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="item-content" className={cn("flex min-w-0 flex-1 flex-col gap-1", className)} {...props} />;
}

export function ItemTitle({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="item-title" className={cn("font-medium leading-none", className)} {...props} />;
}

export function ItemDescription({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="item-description" className={cn("text-sm text-muted-foreground", className)} {...props} />;
}

export function ItemActions({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="item-actions" className={cn("ms-auto flex shrink-0 items-center gap-2", className)} {...props} />;
}

export function ItemSeparator(props: ComponentProps<typeof Separator>) {
  return <Separator data-slot="item-separator" {...props} />;
}
