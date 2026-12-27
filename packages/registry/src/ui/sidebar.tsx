"use client";
import { createContext, useContext, useState, type ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useMobile } from "@/hooks/use-mobile";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
const SidebarContext = createContext<{ open: boolean; setOpen: (value: boolean) => void } | null>(null);
export function SidebarProvider({ children, defaultOpen = true, className }: ComponentProps<"div"> & { defaultOpen?: boolean }) { const [open, setOpen] = useState(defaultOpen); return <SidebarContext.Provider value={{ open, setOpen }}><div data-slot="sidebar-provider" className={cn("flex min-h-96 w-full", className)}>{children}</div></SidebarContext.Provider>; }
export function Sidebar({ children, className, ...props }: ComponentProps<"aside">) { const state = useContext(SidebarContext); const mobile = useMobile(); if (mobile) return <Sheet open={state?.open} onOpenChange={state?.setOpen}><SheetContent side="start" className={cn("w-64 p-0", className)}>{children}</SheetContent></Sheet>; return <aside data-slot="sidebar" aria-label="Workspace sidebar" className={cn("w-64 shrink-0 border-e bg-sidebar p-3 text-sidebar-foreground", state?.open ? "" : "hidden", className)} {...props}>{children}</aside>; }
export const SidebarHeader = ({ className, ...p }: ComponentProps<"div">) => <div className={cn("mb-3 border-b pb-3", className)} {...p} />;
export const SidebarContent = ({ className, ...p }: ComponentProps<"nav">) => <nav aria-label="Sidebar" className={cn("flex flex-col gap-1", className)} {...p} />;
export const SidebarItem = ({ className, ...p }: ComponentProps<"a">) => <a className={cn("rounded-md px-3 py-2 text-sm hover:bg-sidebar-accent", className)} {...p} />;
export const SidebarInput = ({ className, ...p }: ComponentProps<typeof Input>) => <Input aria-label="Filter sidebar" className={cn("mb-2", className)} {...p} />;
export const SidebarSeparator = ({ className, ...p }: ComponentProps<typeof Separator>) => <Separator className={cn("my-2", className)} {...p} />;
export const SidebarSkeleton = ({ className, ...p }: ComponentProps<typeof Skeleton>) => <Skeleton className={cn("h-9 w-full", className)} {...p} />;
export function SidebarTooltip({ label, children }: { label: string; children: React.ReactElement }) { return <Tooltip><TooltipTrigger render={children} /><TooltipContent>{label}</TooltipContent></Tooltip>; }
export function SidebarTrigger({ className, ...p }: ComponentProps<"button">) { const state = useContext(SidebarContext); return <Button type="button" variant="outline" aria-expanded={state?.open} onClick={() => state?.setOpen(!state.open)} className={cn("px-3", className)} {...p}>Menu</Button>; }
