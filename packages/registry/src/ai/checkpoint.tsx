"use client";
import { Marker } from "@/components/ui/marker";
import { Button } from "@/components/ui/button";
export function Checkpoint({ title, onResume, status = "Paused" }: { title: string; onResume?: () => void; status?: string }) { return <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border p-3"><Marker>{status}</Marker><span className="flex-1 text-sm">{title}</span><Button size="sm" onClick={onResume}>Resume</Button></div>; }
