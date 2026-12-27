import { Trace } from "@/components/ui/trace";
export function StackTrace({ frames, title = "Stack trace" }: { frames: string[]; title?: string }) { return <Trace title={title} status={`${frames.length} frames`}><ol className="space-y-1 font-mono text-xs">{frames.map((frame, i) => <li key={`${frame}-${i}`}>{frame}</li>)}</ol></Trace>; }
