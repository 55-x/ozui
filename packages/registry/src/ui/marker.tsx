import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const markerVariants = cva("relative flex min-w-0 items-center gap-2 text-sm", {
  variants: {
    variant: {
      primary: "rounded-md bg-primary/10 px-2.5 py-1 text-primary",
      border: "border-b py-3 text-foreground",
      separator: "w-full justify-center gap-3 text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border",
    },
  },
  defaultVariants: { variant: "primary" },
});

export type MarkerProps = ComponentProps<"div"> & VariantProps<typeof markerVariants>;

export function Marker({ className, variant, ...props }: MarkerProps) {
  return <div data-slot="marker" className={cn(markerVariants({ variant }), className)} {...props} />;
}

export function MarkerIcon({ className, ...props }: ComponentProps<"span">) {
  return <span aria-hidden="true" data-slot="marker-icon" className={cn("inline-flex shrink-0 items-center justify-center [&_svg]:size-4", className)} {...props} />;
}

export function MarkerContent({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="marker-content" className={cn("min-w-0 flex-1", className)} {...props} />;
}
