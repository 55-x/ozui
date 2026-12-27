import { useState } from "react";

import { Input } from "@/components/ui/input";

export default function InputDemo() {
  const [value, setValue] = useState("");
  return <div className="grid max-w-sm gap-5"><label className="grid gap-2 text-sm font-medium">Project name<Input value={value} onChange={(event) => setValue(event.target.value)} placeholder="Untitled project" /></label><label className="grid gap-2 text-sm font-medium">Invalid value<Input aria-invalid="true" defaultValue="Needs correction" /></label><label className="grid gap-2 text-sm font-medium">Disabled<Input disabled defaultValue="Read only" /></label></div>;
}
