import type { ComponentProps } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export function InputGroup({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="input-group" className={cn("flex w-full items-stretch rounded-md border border-input bg-background focus-within:ring-2 focus-within:ring-ring [&_[data-slot=input-group-input]]:border-0 [&_[data-slot=input-group-input]]:shadow-none [&_[data-slot=input-group-input]]:focus-visible:ring-0", className)} {...props} />;
}

export function InputGroupInput(props: ComponentProps<typeof Input>) {
  return <Input data-slot="input-group-input" className="min-w-0 flex-1 rounded-none" {...props} />;
}

export function InputGroupTextarea(props: ComponentProps<typeof Textarea>) {
  return <Textarea data-slot="input-group-textarea" className="min-w-0 flex-1 rounded-none border-0 focus-visible:ring-0" {...props} />;
}

export function InputGroupAddon({ className, align = "center", ...props }: ComponentProps<"div"> & { align?: "start" | "center" | "end" }) {
  return <div data-slot="input-group-addon" className={cn("flex shrink-0 items-center justify-center px-3 text-sm text-muted-foreground", align === "start" && "order-first border-e", align === "end" && "order-last border-s", className)} {...props} />;
}

export function InputGroupButton({ className, ...props }: ComponentProps<typeof Button>) {
  return <Button data-slot="input-group-button" className={cn("m-1", className)} {...props} />;
}
