import { Badge } from "@/components/ui/badge";

export default function BadgeDemo() {
  return <div className="flex flex-wrap gap-3"><Badge>Primary</Badge><Badge variant="secondary">Secondary</Badge><Badge variant="outline">Outline</Badge><Badge variant="destructive">Destructive</Badge><Badge variant="ghost">Ghost</Badge><Badge variant="link" render={<a href="#badge-link" />}>Link</Badge></div>;
}
