import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export default function SheetDemo() {
  return <div className="flex flex-wrap gap-3">{(["start", "end", "top", "bottom"] as const).map((side) => <Sheet key={side}><SheetTrigger render={<Button variant="outline" />}>Open {side}</SheetTrigger><SheetContent side={side}><SheetHeader><SheetTitle>Project details</SheetTitle><SheetDescription>Quick settings for this project.</SheetDescription></SheetHeader><div className="text-sm">Current plan: Team</div><SheetFooter><SheetClose render={<Button />}>Done</SheetClose></SheetFooter></SheetContent></Sheet>)}</div>;
}
