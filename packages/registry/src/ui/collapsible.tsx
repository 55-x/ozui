"use client";

import { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export const Collapsible = BaseCollapsible.Root;

export function CollapsibleTrigger({ className, ...props }: ComponentProps<typeof BaseCollapsible.Trigger>) {
  return <BaseCollapsible.Trigger data-slot="collapsible-trigger" className={cn("rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring", className)} {...props} />;
}

export function CollapsibleContent({ className, ...props }: ComponentProps<typeof BaseCollapsible.Panel>) {
  return <BaseCollapsible.Panel data-slot="collapsible-content" className={cn("overflow-hidden", className)} {...props} />;
}
