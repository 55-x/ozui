"use client";

import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import { Radio as BaseRadio } from "@base-ui/react/radio";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function RadioGroup({ className, ...props }: ComponentProps<typeof BaseRadioGroup>) {
  return <BaseRadioGroup data-slot="radio-group" className={cn("grid gap-3", className)} {...props} />;
}

export function RadioGroupItem({ className, ...props }: ComponentProps<typeof BaseRadio.Root>) {
  return <BaseRadio.Root data-slot="radio-group-item" className={cn("inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-full border border-input bg-background outline-none focus-visible:ring-2 focus-visible:ring-ring data-[checked]:border-primary disabled:cursor-not-allowed disabled:opacity-50", className)} {...props}><BaseRadio.Indicator className="flex items-center justify-center"><span className="size-2 rounded-full bg-primary" /></BaseRadio.Indicator></BaseRadio.Root>;
}
