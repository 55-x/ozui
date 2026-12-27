import { Separator } from "@/components/ui/separator";

export default function SeparatorDemo() {
  return <div className="flex max-w-lg items-center gap-5"><span>Overview</span><Separator orientation="vertical" className="h-6" /><span>Activity</span><Separator orientation="vertical" className="h-6" /><span>Settings</span></div>;
}
