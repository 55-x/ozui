import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export default function RadioGroupDemo() {
  return <RadioGroup aria-label="Notification preference" defaultValue="mentions"><Label className="flex items-center gap-2"><RadioGroupItem value="all" />All activity</Label><Label className="flex items-center gap-2"><RadioGroupItem value="mentions" />Mentions only</Label><Label className="flex items-center gap-2"><RadioGroupItem value="none" disabled />Nothing</Label></RadioGroup>;
}
