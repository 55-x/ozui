import { Trace } from "@/components/ui/trace";
export function Task({ title, status = "In progress", children }: { title: string; status?: string; children?: React.ReactNode }) { return <Trace title={title} status={status}>{children ?? <p>Task details</p>}</Trace>; }
