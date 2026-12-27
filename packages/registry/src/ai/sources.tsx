import { Trace } from "@/components/ui/trace";
export type Source = { title: string; href: string; description?: string };
export function Sources({ sources, title = "Sources" }: { sources: Source[]; title?: string }) { return <Trace title={title} status={`${sources.length} references`}><ol className="space-y-2">{sources.map((source, i) => <li key={`${source.href}-${i}`}><a className="font-medium underline underline-offset-4" href={source.href}>{source.title}</a>{source.description && <p className="text-muted-foreground">{source.description}</p>}</li>)}</ol></Trace>; }
