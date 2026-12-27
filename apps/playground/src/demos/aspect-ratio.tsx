import { AspectRatio } from "@/components/ui/aspect-ratio";

export default function AspectRatioDemo() {
  return <div className="grid max-w-2xl grid-cols-2 gap-5"><AspectRatio ratio={16 / 9} className="overflow-hidden rounded-lg bg-muted"><div className="flex size-full items-center justify-center text-muted-foreground">16:9</div></AspectRatio><AspectRatio ratio={1} className="overflow-hidden rounded-lg bg-accent"><div className="flex size-full items-center justify-center text-accent-foreground">1:1</div></AspectRatio></div>;
}
