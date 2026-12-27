import type { ComponentProps } from "react";

import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export function ButtonGroup({ className, orientation = "horizontal", ...props }: ComponentProps<"div"> & { orientation?: "horizontal" | "vertical" }) {
  return <div role="group" data-slot="button-group" data-orientation={orientation} className={cn("inline-flex items-center [&>*:not(:first-child)]:rounded-s-none [&>*:not(:last-child)]:rounded-e-none", orientation === "vertical" && "flex-col [&>*:not(:first-child)]:rounded-ts-none [&>*:not(:last-child)]:rounded-be-none", className)} {...props} />;
}

export function ButtonGroupSeparator({ className, orientation = "vertical", ...props }: ComponentProps<typeof Separator>) {
  return <Separator data-slot="button-group-separator" orientation={orientation} className={cn("relative z-10 mx-[-1px]", className)} {...props} />;
}
