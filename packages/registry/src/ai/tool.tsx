import { Trace } from "@/components/ui/trace";
import { CodeBlock } from "@/components/ui/code-block";
export function Tool({ name, input, output, status = "Complete" }: { name: string; input?: string; output?: string; status?: string }) { return <Trace title={name} status={status}><div className="space-y-2">{input && <CodeBlock language="json" code={input} />}{output && <CodeBlock language="text" code={output} />}</div></Trace>; }
