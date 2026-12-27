import { Trace } from "@/components/ui/trace";
import { CodeBlock } from "@/components/ui/code-block";
export function TestResults({ passed, failed = 0, output = "", title = "Test results" }: { passed: number; failed?: number; output?: string; title?: string }) { return <Trace title={title} status={failed ? `${failed} failed` : `${passed} passed`}>{output ? <CodeBlock language="text" code={output} /> : <p>{passed} passed, {failed} failed</p>}</Trace>; }
