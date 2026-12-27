import { useState } from "react";
import { ModelSelector } from "@/components/ai/model-selector";
export default function Demo() { const [model, setModel] = useState("Balanced"); return <ModelSelector value={model} models={["Fast", "Balanced", "Detailed"]} onValueChange={setModel} />; }
