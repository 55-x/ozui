import { useState } from "react";

import { Button } from "@/components/ui/button";
import { DirectionProvider } from "@/components/ui/direction";

export default function DirectionDemo() {
  const [direction, setDirection] = useState<"ltr" | "rtl">("ltr");
  return <DirectionProvider direction={direction}><div dir={direction} className="grid max-w-md gap-4 rounded-lg border p-4 text-start"><p>Current direction: {direction.toUpperCase()}</p><Button className="justify-self-start" onClick={() => setDirection((value) => value === "ltr" ? "rtl" : "ltr")}>Switch direction</Button><p className="text-sm text-muted-foreground">Text alignment and logical spacing follow the provider.</p></div></DirectionProvider>;
}
