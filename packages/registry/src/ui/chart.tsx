"use client";
import { ResponsiveContainer, Tooltip, type ResponsiveContainerProps, type TooltipProps } from "recharts";
import { cn } from "@/lib/utils";
export const ChartContainer = ({ className, ...props }: ResponsiveContainerProps) => <div className={cn("h-72 w-full", className)}><ResponsiveContainer {...props} /></div>;
export const ChartTooltip = (props: TooltipProps) => <Tooltip {...props} />;
