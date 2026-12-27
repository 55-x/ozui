import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const cardVariants = cva("group/card flex flex-col overflow-hidden rounded-lg border bg-card text-card-foreground", {
  variants: {
    size: {
      sm: "gap-3 py-3",
      md: "gap-5 py-5",
    },
  },
  defaultVariants: { size: "md" },
});

export type CardProps = Omit<ComponentProps<"div">, "size"> & VariantProps<typeof cardVariants>;

export function Card({ className, size, ...props }: CardProps) {
  return (
    <div
      data-slot="card"
      data-size={size ?? "md"}
      className={cn(cardVariants({ size }), className)}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="card-header" className={cn("group/card-header @container/card-header grid grid-cols-[1fr_auto] gap-x-4 gap-y-1.5 px-5 group-data-[size=sm]/card:px-3", className)} {...props} />;
}

export function CardTitle({ className, ...props }: ComponentProps<"h3">) {
  return <h3 data-slot="card-title" className={cn("col-start-1 text-base font-semibold", className)} {...props} />;
}

export function CardDescription({ className, ...props }: ComponentProps<"p">) {
  return <p data-slot="card-description" className={cn("col-start-1 text-sm text-muted-foreground", className)} {...props} />;
}

export function CardAction({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="card-action" className={cn("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className)} {...props} />;
}

export function CardContent({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="card-content" className={cn("px-5 group-data-[size=sm]/card:px-3", className)} {...props} />;
}

export function CardFooter({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="card-footer" className={cn("flex items-center gap-2 px-5 group-data-[size=sm]/card:px-3", className)} {...props} />;
}
