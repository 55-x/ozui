import { Trace } from "@/components/ui/trace";
export function Subagent({ name, task, status = "Working", children }: { name: string; task: string; status?: string; children?: React.ReactNode }) { return <Trace title={name} status={status}><p>{task}</p>{children && <div className="mt-2">{children}</div>}</Trace>; }
