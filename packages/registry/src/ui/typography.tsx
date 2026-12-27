import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function Typography({ className, ...props }: ComponentProps<"article">) {
  return <article data-slot="typography" className={cn("typeset", className)} {...props} />;
}

export function TypographyHeading({ className, ...props }: ComponentProps<"h1">) {
  return <h1 className={cn("scroll-m-20 text-3xl font-semibold tracking-tight", className)} {...props} />;
}

export function TypographyLead({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("text-lg text-muted-foreground", className)} {...props} />;
}

export function TypographyMuted({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("text-sm text-muted-foreground", className)} {...props} />;
}

export function TypographyList({ className, ...props }: ComponentProps<"ul">) {
  return <ul className={cn("my-6 ms-6 list-disc [&>li]:mt-2", className)} {...props} />;
}
