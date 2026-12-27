"use client";
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";
export function Trace({ title, status, children, className }: { title: string; status?: string; children: React.ReactNode; className?: string }) { return <Collapsible className={cn("rounded-md border", className)}><CollapsibleTrigger className="flex w-full items-center justify-between p-3 text-start"><span className="font-medium">{title}</span><span className="text-xs text-muted-foreground">{status ?? "Details"}</span></CollapsibleTrigger><CollapsibleContent className="border-t p-3 text-sm">{children}</CollapsibleContent></Collapsible>; }
