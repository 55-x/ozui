import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const bubbleVariants = cva("w-fit max-w-[80%] break-words rounded-2xl px-4 py-2.5 text-sm leading-relaxed", {
  variants: {
    variant: {
      primary: "bg-primary text-primary-foreground",
      secondary: "bg-secondary text-secondary-foreground",
      muted: "bg-muted text-foreground",
      tinted: "bg-accent text-accent-foreground",
      outline: "border bg-background text-foreground",
      destructive: "bg-destructive/10 text-destructive",
      ghost: "bg-transparent text-foreground",
    },
  },
  defaultVariants: { variant: "primary" },
});

export function Bubble({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="bubble" className={cn("flex w-full", className)} {...props} />;
}

export type BubbleContentProps = ComponentProps<"div"> & VariantProps<typeof bubbleVariants> & { align?: "start" | "end" };

export function BubbleContent({ className, variant, align = "start", ...props }: BubbleContentProps) {
  return <div data-slot="bubble-content" className={cn("ms-0", align === "end" && "ms-auto", bubbleVariants({ variant }), className)} {...props} />;
}

export function BubbleReactions({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="bubble-reactions" className={cn("mt-1 flex items-center gap-1 text-xs", className)} {...props} />;
}

export function BubbleGroup({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="bubble-group" className={cn("flex flex-col gap-2", className)} {...props} />;
}
