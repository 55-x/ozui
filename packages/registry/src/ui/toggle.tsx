"use client";

import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const toggleVariants = cva("inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 data-[pressed]:bg-accent data-[pressed]:text-accent-foreground", {
  variants: { variant: { primary: "bg-transparent", outline: "border border-input bg-transparent" }, size: { sm: "h-8 px-2.5", md: "h-9 px-3", lg: "h-10 px-4" } },
  defaultVariants: { variant: "primary", size: "md" },
});

export type ToggleProps = ComponentProps<typeof BaseToggle> & VariantProps<typeof toggleVariants>;

export function Toggle({ className, variant, size, ...props }: ToggleProps) {
  return <BaseToggle data-slot="toggle" className={cn(toggleVariants({ variant, size }), className)} {...props} />;
}
