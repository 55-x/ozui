"use client";

import { OTPField as BaseOTPField } from "@base-ui/react/otp-field";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function InputOTP({ className, ...props }: ComponentProps<typeof BaseOTPField.Root>) {
  return <BaseOTPField.Root data-slot="input-otp" className={cn("flex items-center gap-2", className)} {...props} />;
}

export function InputOTPSlot({ className, ...props }: ComponentProps<typeof BaseOTPField.Input>) {
  return <BaseOTPField.Input data-slot="input-otp-slot" className={cn("size-10 rounded-md border border-input bg-background text-center text-lg outline-none focus-visible:ring-2 focus-visible:ring-ring data-[filled]:border-primary disabled:opacity-50", className)} {...props} />;
}

export function InputOTPGroup({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="input-otp-group" className={cn("flex items-center gap-1", className)} {...props} />;
}

export function InputOTPSeparator({ className, ...props }: ComponentProps<"span">) {
  return <span aria-hidden="true" data-slot="input-otp-separator" className={cn("px-1 text-muted-foreground", className)} {...props}>-</span>;
}
