import { ScrollArea, ScrollBar, ScrollAreaViewport } from "@/components/ui/scroll-area";

export default function ScrollAreaDemo() {
  return <ScrollArea className="h-48 max-w-md rounded-md border"><ScrollAreaViewport className="p-4"><div className="min-w-[34rem] space-y-3"><h3 className="font-medium">Recent activity</h3>{Array.from({ length: 8 }, (_, index) => <p key={index} className="border-b pb-2 text-sm text-muted-foreground">Activity item {index + 1} — updated recently</p>)}</div></ScrollAreaViewport><ScrollBar orientation="vertical" /><ScrollBar orientation="horizontal" /></ScrollArea>;
}
