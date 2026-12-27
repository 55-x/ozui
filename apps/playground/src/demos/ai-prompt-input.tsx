import { useState } from "react";
import { PromptInput } from "@/components/ai/prompt-input";
export default function Demo() { const [value, setValue] = useState(""); return <div className="max-w-xl space-y-2"><PromptInput value={value} onChange={setValue} onSubmit={() => setValue("")} /><p className="text-xs text-muted-foreground">Enter a prompt to enable send.</p></div>; }
