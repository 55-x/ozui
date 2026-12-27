import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function SelectDemo() {
  return <div className="grid max-w-sm gap-4"><label className="grid gap-2 text-sm font-medium">Team role<Select defaultValue="editor"><SelectTrigger><SelectValue placeholder="Choose a role" /></SelectTrigger><SelectContent><SelectGroup><SelectLabel>Workspace roles</SelectLabel><SelectItem value="owner">Owner</SelectItem><SelectItem value="editor">Editor</SelectItem><SelectItem value="viewer">Viewer</SelectItem></SelectGroup><SelectSeparator /><SelectItem value="guest" disabled>Guest (unavailable)</SelectItem></SelectContent></Select></label><Select><SelectTrigger aria-label="Optional selection"><SelectValue placeholder="Optional" /></SelectTrigger><SelectContent><SelectItem value="none">None</SelectItem><SelectItem value="other">Other</SelectItem></SelectContent></Select></div>;
}
