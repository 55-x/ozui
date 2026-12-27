"use client";
import { Item, ItemContent, ItemTitle, ItemDescription } from "@/components/ui/item";
import { Button } from "@/components/ui/button";
export function Confirmation({ title, description, onConfirm, onCancel, confirmLabel = "Confirm" }: { title: string; description: string; onConfirm?: () => void; onCancel?: () => void; confirmLabel?: string }) { return <Item variant="outline"><ItemContent><ItemTitle>{title}</ItemTitle><ItemDescription>{description}</ItemDescription></ItemContent><Button variant="outline" onClick={onCancel}>Cancel</Button><Button onClick={onConfirm}>{confirmLabel}</Button></Item>; }
