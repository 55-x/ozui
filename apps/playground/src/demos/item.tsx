import { Button } from "@/components/ui/button";
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemSeparator, ItemTitle } from "@/components/ui/item";

export default function ItemDemo() {
  return <div className="max-w-lg"><Item variant="outline"><ItemMedia aria-hidden="true">✦</ItemMedia><ItemContent><ItemTitle>Design review</ItemTitle><ItemDescription>Updated 10 minutes ago · 4 comments</ItemDescription></ItemContent><ItemActions><Button size="sm" variant="outline">Open</Button></ItemActions></Item><ItemSeparator className="my-2" /><Item variant="muted"><ItemMedia aria-hidden="true">✓</ItemMedia><ItemContent><ItemTitle>Build finished</ItemTitle><ItemDescription>Your changes are ready to deploy.</ItemDescription></ItemContent></Item></div>;
}
