import { AIMessage } from "@/components/ai/message";
export default function Demo() { return <AIMessage onCopy={() => void navigator.clipboard?.writeText("Here is a concise answer.")}>Here is a concise answer with a clear next step.</AIMessage>; }
