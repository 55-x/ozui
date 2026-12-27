"use client";

import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function Accordion({ className, ...props }: ComponentProps<typeof BaseAccordion.Root>) {
  return <BaseAccordion.Root data-slot="accordion" className={cn("w-full", className)} {...props} />;
}

export function AccordionItem({ className, ...props }: ComponentProps<typeof BaseAccordion.Item>) {
  return <BaseAccordion.Item data-slot="accordion-item" className={cn("border-b last:border-b-0", className)} {...props} />;
}

export function AccordionHeader({ className, ...props }: ComponentProps<typeof BaseAccordion.Header>) {
  return <BaseAccordion.Header className={cn("flex", className)} {...props} />;
}

export function AccordionTrigger({ className, children, ...props }: ComponentProps<typeof BaseAccordion.Trigger>) {
  return <BaseAccordion.Trigger data-slot="accordion-trigger" className={cn("flex flex-1 items-center justify-between gap-4 py-4 text-start text-sm font-medium outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50", className)} {...props}>{children}<span aria-hidden="true" className="text-muted-foreground">⌄</span></BaseAccordion.Trigger>;
}

export function AccordionContent({ className, ...props }: ComponentProps<typeof BaseAccordion.Panel>) {
  return <BaseAccordion.Panel data-slot="accordion-content" className={cn("overflow-hidden pb-4 text-sm text-muted-foreground", className)} {...props} />;
}
