import { useState } from "react";

import { Slider } from "@/components/ui/slider";

export default function SliderDemo() {
  const [value, setValue] = useState<number | readonly number[]>([42]);
  return <div className="grid max-w-md gap-4"><label className="grid gap-2 text-sm">Volume: {Array.isArray(value) ? value[0] : value}%<Slider min={0} max={100} value={value} onValueChange={setValue} /></label><label className="grid gap-2 text-sm">Disabled range<Slider defaultValue={[60]} disabled /></label></div>;
}
