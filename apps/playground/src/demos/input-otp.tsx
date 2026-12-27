import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp";

export default function InputOTPDemo() {
  return <div className="grid gap-4"><label className="grid gap-2 text-sm font-medium">Verification code<InputOTP length={6} inputMode="numeric"><InputOTPGroup><InputOTPSlot /><InputOTPSlot /><InputOTPSlot /></InputOTPGroup><InputOTPSeparator /><InputOTPGroup><InputOTPSlot /><InputOTPSlot /><InputOTPSlot /></InputOTPGroup></InputOTP></label><p className="text-sm text-muted-foreground">Enter the 6-digit code from your authenticator.</p></div>;
}
