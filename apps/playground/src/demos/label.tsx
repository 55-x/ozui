import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export default function LabelDemo() {
  return <div className="grid max-w-sm gap-5"><div className="grid gap-2"><Label htmlFor="label-email">Email address</Label><Input id="label-email" type="email" placeholder="you@example.com" /></div><div className="grid gap-2"><Label htmlFor="label-locked">Disabled field</Label><Input id="label-locked" disabled value="Read only" readOnly /></div></div>;
}
