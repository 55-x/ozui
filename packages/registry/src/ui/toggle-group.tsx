"use client";

import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";
import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function ToggleGroup({ className, orientation = "horizontal", ...props }: ComponentProps<typeof BaseToggleGroup>) {
  return <BaseToggleGroup data-slot="toggle-group" orientation={orientation} className={cn("inline-flex items-center gap-1", orientation === "vertical" && "flex-col", className)} {...props} />;
}

export function ToggleGroupItem({ className, ...props }: ComponentProps<typeof BaseToggle>) {
  return <BaseToggle data-slot="toggle-group-item" className={cn("inline-flex h-9 min-w-9 items-center justify-center rounded-md px-3 text-sm outline-none hover:bg-accent data-[pressed]:bg-accent data-[pressed]:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50", className)} {...props} />;
}
