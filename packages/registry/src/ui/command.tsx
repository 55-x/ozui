"use client";
import { Command as Base } from "cmdk";
import { cn } from "@/lib/utils";
export const Command = ({ className, ...props }: React.ComponentProps<typeof Base>) => <Base data-slot="command" className={cn("flex max-h-80 flex-col overflow-hidden rounded-md border bg-popover text-popover-foreground", className)} {...props} />;
export const CommandInput = ({ className, ...props }: React.ComponentProps<typeof Base.Input>) => <Base.Input data-slot="command-input" className={cn("h-11 border-b bg-transparent px-3 text-sm outline-none", className)} {...props} />;
export const CommandList = ({ className, ...props }: React.ComponentProps<typeof Base.List>) => <Base.List data-slot="command-list" className={cn("overflow-y-auto p-1", className)} {...props} />;
export const CommandEmpty = Base.Empty;
export const CommandGroup = ({ className, ...props }: React.ComponentProps<typeof Base.Group>) => <Base.Group data-slot="command-group" className={cn("p-1 text-sm", className)} {...props} />;
export const CommandItem = ({ className, ...props }: React.ComponentProps<typeof Base.Item>) => <Base.Item data-slot="command-item" className={cn("rounded px-2 py-1.5 aria-selected:bg-accent", className)} {...props} />;
