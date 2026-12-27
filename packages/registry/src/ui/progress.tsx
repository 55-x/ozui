"use client";

import { Progress as BaseProgress } from "@base-ui/react/progress";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function Progress({ className, ...props }: ComponentProps<typeof BaseProgress.Root>) {
  return <BaseProgress.Root data-slot="progress" className={cn("grid gap-2", className)} {...props} />;
}

export function ProgressLabel({ className, ...props }: ComponentProps<typeof BaseProgress.Label>) {
  return <BaseProgress.Label className={cn("text-sm font-medium", className)} {...props} />;
}

export function ProgressTrack({ className, ...props }: ComponentProps<typeof BaseProgress.Track>) {
  return <BaseProgress.Track className={cn("relative h-2 w-full overflow-hidden rounded-full bg-secondary", className)} {...props} />;
}

export function ProgressIndicator({ className, ...props }: ComponentProps<typeof BaseProgress.Indicator>) {
  return <BaseProgress.Indicator className={cn("h-full w-[var(--progress)] rounded-full bg-primary transition-[width]", className)} {...props} />;
}

export function ProgressValue({ className, ...props }: ComponentProps<typeof BaseProgress.Value>) {
  return <BaseProgress.Value className={cn("text-xs text-muted-foreground", className)} {...props} />;
}
