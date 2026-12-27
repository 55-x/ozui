import { cloneElement, type ComponentProps, type ReactElement } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

export const badgeVariants = cva(
  "inline-flex items-center rounded-sm border border-transparent px-2 py-0.5 text-xs font-medium",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground",
        outline: "border-border text-foreground",
        destructive: "bg-destructive text-destructive-foreground",
        ghost: "bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

export type BadgeProps = ComponentProps<"span"> & VariantProps<typeof badgeVariants> & {
  render?: ReactElement<ComponentProps<"span">>;
};

export function Badge({ className, variant, render, children, ...props }: BadgeProps) {
  const classes = cn(badgeVariants({ variant }), className);
  if (render) {
    return cloneElement(render, { ...props, className: cn(render.props.className, classes), children });
  }
  return <span className={classes} {...props}>{children}</span>;
}
