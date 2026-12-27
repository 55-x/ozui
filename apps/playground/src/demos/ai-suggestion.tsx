import { Suggestion } from "@/components/ai/suggestion";
export default function Demo() { return <div className="flex flex-wrap gap-2"><Suggestion onSelect={() => undefined}>Summarize this</Suggestion><Suggestion onSelect={() => undefined}>Show examples</Suggestion><Suggestion disabled>Unavailable</Suggestion></div>; }
