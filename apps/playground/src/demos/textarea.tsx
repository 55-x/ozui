import { useState } from "react";

import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function TextareaDemo() {
  const [value, setValue] = useState("A short project summary.");
  return <div className="grid max-w-lg gap-5"><div className="grid gap-2"><Label htmlFor="summary">Summary</Label><Textarea id="summary" value={value} onChange={(event) => setValue(event.target.value)} rows={4} /></div><Textarea aria-label="Invalid notes" aria-invalid="true" defaultValue="Please check this value." /><Textarea aria-label="Disabled notes" disabled placeholder="Unavailable" /></div>;
}
