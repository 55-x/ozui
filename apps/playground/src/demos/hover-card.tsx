import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";

export default function HoverCardDemo() {
  return <HoverCard><HoverCardTrigger render={<a href="#profile" className="font-medium text-primary underline underline-offset-4" />}>@jordan</HoverCardTrigger><HoverCardContent><div className="flex items-center gap-3"><div aria-hidden="true" className="flex size-10 items-center justify-center rounded-full bg-primary/10 font-medium text-primary">JL</div><div><p className="font-semibold">Jordan Lee</p><p className="text-sm text-muted-foreground">Product designer</p></div></div><p className="mt-3 text-sm text-muted-foreground">Design systems and accessible interfaces.</p></HoverCardContent></HoverCard>;
}
