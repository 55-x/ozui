import type { ComponentProps } from "react";

import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export function Field({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="field" className={cn("group/field flex w-full flex-col gap-2", className)} {...props} />;
}

export function FieldLabel(props: ComponentProps<typeof Label>) {
  return <Label data-slot="field-label" {...props} />;
}

export function FieldDescription({ className, ...props }: ComponentProps<"p">) {
  return <p data-slot="field-description" className={cn("text-sm text-muted-foreground", className)} {...props} />;
}

export function FieldError({ className, children, ...props }: ComponentProps<"div">) {
  if (!children) return null;
  return <div role="alert" data-slot="field-error" className={cn("text-sm text-destructive", className)} {...props}>{children}</div>;
}

export function FieldSeparator({ children, className, ...props }: ComponentProps<"div">) {
  return <div data-slot="field-separator" className={cn("flex items-center gap-3 text-xs text-muted-foreground", className)} {...props}><Separator className="flex-1" />{children}<Separator className="flex-1" /></div>;
}
