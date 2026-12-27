"use client";

import { Slider as BaseSlider } from "@base-ui/react/slider";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function Slider({ className, ...props }: ComponentProps<typeof BaseSlider.Root>) {
  return <BaseSlider.Root data-slot="slider" className={cn("relative flex w-full touch-none select-none items-center", className)} {...props}><BaseSlider.Control className="relative flex h-5 w-full items-center"><BaseSlider.Track className="relative h-2 w-full grow overflow-hidden rounded-full bg-secondary"><BaseSlider.Indicator className="absolute h-full bg-primary" /></BaseSlider.Track><BaseSlider.Thumb className="block size-4 rounded-full border-2 border-primary bg-background shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-ring" /></BaseSlider.Control></BaseSlider.Root>;
}
