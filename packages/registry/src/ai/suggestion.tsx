"use client";
import { Button } from "@/components/ui/button";
export function Suggestion({ children, onSelect, disabled }: { children: React.ReactNode; onSelect?: () => void; disabled?: boolean }) { return <Button type="button" variant="outline" size="sm" disabled={disabled} onClick={onSelect}>{children}</Button>; }
