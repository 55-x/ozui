import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const alertVariants = cva("relative grid w-full grid-cols-[auto_1fr] gap-x-3 gap-y-1 rounded-lg border p-4 text-sm", {
  variants: {
    variant: {
      primary: "border-border bg-card text-card-foreground [&>svg]:text-primary",
      secondary: "border-border bg-muted text-foreground [&>svg]:text-muted-foreground",
      destructive: "border-destructive/40 bg-destructive/10 text-foreground [&>svg]:text-destructive",
      outline: "border-border bg-background text-foreground [&>svg]:text-muted-foreground",
    },
  },
  defaultVariants: { variant: "primary" },
});

export type AlertProps = ComponentProps<"div"> & VariantProps<typeof alertVariants>;

export function Alert({ className, variant, ...props }: AlertProps) {
  return <div role="alert" data-slot="alert" className={cn(alertVariants({ variant }), className)} {...props} />;
}

export function AlertTitle({ className, ...props }: ComponentProps<"h3">) {
  return <h3 data-slot="alert-title" className={cn("col-start-2 font-medium leading-none", className)} {...props} />;
}

export function AlertDescription({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="alert-description" className={cn("col-start-2 text-sm text-muted-foreground [&_p]:leading-relaxed", className)} {...props} />;
}

export function AlertAction({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="alert-action" className={cn("col-start-2 mt-2 flex items-center gap-2", className)} {...props} />;
}
