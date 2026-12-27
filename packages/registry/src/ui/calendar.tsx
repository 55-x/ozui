"use client";
import { DayPicker } from "react-day-picker";
import { cn } from "@/lib/utils";
import "react-day-picker/style.css";
export function Calendar({ className, labels, style, ...props }: React.ComponentProps<typeof DayPicker>) { return <DayPicker data-slot="calendar" className={cn("rounded-md border bg-background p-3", className)} labels={{ ...labels, labelDayButton: (date) => String(date.getDate()) }} style={{ "--rdp-accent-color": "var(--primary)", "--rdp-accent-background-color": "var(--accent)", "--rdp-range_start-color": "var(--primary-foreground)", "--rdp-range_end-color": "var(--primary-foreground)", ...style } as React.CSSProperties} {...props} />; }
