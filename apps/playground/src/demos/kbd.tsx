import { Kbd, KbdGroup } from "@/components/ui/kbd";

export default function KbdDemo() {
  return <div className="flex flex-col gap-4 text-sm"><div className="flex items-center gap-2">Save changes <KbdGroup><Kbd>Ctrl</Kbd><span>+</span><Kbd>S</Kbd></KbdGroup></div><div className="flex items-center gap-2">Open command search <KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup></div></div>;
}
