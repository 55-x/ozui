import { useState } from "react";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export default function CheckboxDemo() {
  const [accepted, setAccepted] = useState(false);
  return <div className="grid gap-4"><label className="flex items-center gap-2"><Checkbox checked={accepted} onCheckedChange={setAccepted} /><span>Accept the terms</span></label><label className="flex items-center gap-2"><Checkbox defaultChecked disabled /><span className="text-muted-foreground">Locked selection</span></label><label className="flex items-center gap-2"><Checkbox indeterminate aria-label="Partially selected" /><span>Some items selected</span></label></div>;
}
