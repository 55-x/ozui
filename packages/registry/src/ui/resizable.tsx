"use client";
import { Group, Panel, Separator } from "react-resizable-panels";
import { cn } from "@/lib/utils";
export const ResizablePanelGroup = ({ className, ...props }: React.ComponentProps<typeof Group>) => <Group data-slot="resizable-group" className={cn("flex h-full w-full data-[orientation=vertical]:flex-col", className)} {...props} />;
export const ResizablePanel = Panel;
export const ResizableHandle = ({ className, ...props }: React.ComponentProps<typeof Separator>) => <Separator className={cn("relative w-px bg-border after:absolute after:inset-y-0 after:-start-1 after:w-2 data-[orientation=vertical]:h-px data-[orientation=vertical]:w-full", className)} {...props} />;
