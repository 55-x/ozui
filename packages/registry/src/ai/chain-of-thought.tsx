import { Trace } from "@/components/ui/trace";
export function ChainOfThought({ children = "Reasoning steps are available for review.", title = "Chain of thought", ...props }: { children?: React.ReactNode; title?: string; status?: string }) { return <Trace title={title} status={props.status}>{children}</Trace>; }
