import { Trace } from "@/components/ui/trace";
export default function Demo() { return <div className="max-w-xl space-y-2"><Trace title="Planning response" status="1.2s"><p>Collected context and selected a response plan.</p></Trace><Trace title="Tool call: search" status="Complete"><code>query: component accessibility</code></Trace></div>; }
