import { useState } from "react";
import { AIChat } from "@/components/ai/chat";
export default function Demo() { const [value, setValue] = useState(""); return <AIChat value={value} onValueChange={setValue} onSubmit={() => setValue("")} messages={[{ id: "1", role: "user", content: "Can you summarize this?" }, { id: "2", role: "assistant", content: "It covers the main goals, key decisions, and next steps." }]} />; }
