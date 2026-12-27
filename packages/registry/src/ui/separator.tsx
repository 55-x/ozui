import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export type SeparatorProps = ComponentProps<"div"> & { orientation?: "horizontal" | "vertical"; decorative?: boolean };

export function Separator({ className, orientation = "horizontal", decorative = true, ...props }: SeparatorProps) {
  const classes = cn("shrink-0 bg-border", orientation === "horizontal" ? "h-px w-full" : "h-full w-px", className);
  return <div aria-hidden={decorative || undefined} role={decorative ? undefined : "separator"} aria-orientation={decorative ? undefined : orientation} data-slot="separator" data-orientation={orientation} className={classes} {...props} />;
}
