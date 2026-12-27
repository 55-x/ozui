import { Button } from "@/components/ui/button";

export default function ButtonDemo() {
  return <div className="flex flex-col gap-8"><section aria-label="Button variants" className="flex flex-wrap gap-3"><Button>Primary</Button><Button variant="secondary">Secondary</Button><Button variant="outline">Outline</Button><Button variant="ghost">Ghost</Button><Button variant="destructive">Destructive</Button></section><section aria-label="Button sizes" className="flex flex-wrap items-center gap-3"><Button size="sm">Small</Button><Button size="md">Medium</Button><Button size="lg">Large</Button><Button size="icon" aria-label="Icon action">+</Button><Button disabled>Disabled</Button><Button render={<button type="button" />}>Custom render</Button></section></div>;
}
