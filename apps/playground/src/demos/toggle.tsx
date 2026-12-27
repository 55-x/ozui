import { Toggle } from "@/components/ui/toggle";

export default function ToggleDemo() {
  return <div className="flex items-center gap-3"><Toggle aria-label="Bold" defaultPressed><strong>B</strong></Toggle><Toggle aria-label="Italic" variant="outline"><em>I</em></Toggle><Toggle disabled>Disabled</Toggle></div>;
}
