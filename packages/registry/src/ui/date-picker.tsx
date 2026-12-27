"use client";
import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
export function DatePicker() { const [date, setDate] = useState<Date>(); return <Popover><PopoverTrigger render={<Button variant="outline" />}>{date ? date.toLocaleDateString() : "Choose date"}</PopoverTrigger><PopoverContent className="w-fit p-0"><Calendar mode="single" selected={date} onSelect={setDate} /></PopoverContent></Popover>; }
