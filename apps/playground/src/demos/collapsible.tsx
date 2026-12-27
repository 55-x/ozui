import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

export default function CollapsibleDemo() {
  const [open, setOpen] = useState(false);
  return <Collapsible open={open} onOpenChange={setOpen} className="max-w-md rounded-lg border p-4"><div className="flex items-center justify-between"><span className="font-medium">Your workspace</span><CollapsibleTrigger render={<Button size="sm" variant="outline" />}>{open ? "Hide" : "Show"} details</CollapsibleTrigger></div><CollapsibleContent className="pt-4 text-sm text-muted-foreground">Three members · Updated today</CollapsibleContent></Collapsible>;
}
