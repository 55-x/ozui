import { Trace } from "@/components/ui/trace";
export function Reasoning({ children, open = false }: { children: React.ReactNode; open?: boolean }) { return <Trace title="Reasoning" status="Details"><div data-open={open}>{children}</div></Trace>; }
