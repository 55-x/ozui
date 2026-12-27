import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function Spinner({ className, ...props }: ComponentProps<"svg">) {
  return <svg role="status" aria-label="Loading" data-slot="spinner" viewBox="0 0 24 24" fill="none" className={cn("size-4 animate-spin text-current", className)} {...props}><circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" /><path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>;
}
