import { useState } from "react";

import { Switch } from "@/components/ui/switch";

export default function SwitchDemo() {
  const [enabled, setEnabled] = useState(true);
  return <div className="grid gap-4"><label className="flex items-center gap-3"><Switch checked={enabled} onCheckedChange={setEnabled} />Enable notifications <span className="text-muted-foreground">{enabled ? "On" : "Off"}</span></label><label className="flex items-center gap-3"><Switch disabled />Unavailable</label></div>;
}
