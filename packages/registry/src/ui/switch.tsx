"use client";

import { Switch as BaseSwitch } from "@base-ui/react/switch";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function Switch({ className, ...props }: ComponentProps<typeof BaseSwitch.Root>) {
  return <BaseSwitch.Root data-slot="switch" className={cn("peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center justify-start rounded-full border border-transparent bg-input px-0.5 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring data-[checked]:justify-end data-[checked]:bg-primary disabled:cursor-not-allowed disabled:opacity-50", className)} {...props}><BaseSwitch.Thumb className="pointer-events-none block size-4 rounded-full bg-background shadow-sm transition-all" /></BaseSwitch.Root>;
}
