import { Trace } from "@/components/ui/trace";
import { CodeBlock } from "@/components/ui/code-block";
export function Terminal({ command, output, status = "Complete" }: { command: string; output: string; status?: string }) { return <Trace title={command} status={status}><CodeBlock language="shell" code={output} /></Trace>; }
