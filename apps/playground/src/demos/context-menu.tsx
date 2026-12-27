import { Button } from "@/components/ui/button";
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuTrigger } from "@/components/ui/context-menu";

export default function ContextMenuDemo() {
  return <ContextMenu><ContextMenuTrigger render={<Button variant="outline" />}>Right click or press the context-menu key</ContextMenuTrigger><ContextMenuContent><ContextMenuItem>Back</ContextMenuItem><ContextMenuItem>Forward</ContextMenuItem><ContextMenuSeparator /><ContextMenuItem>Inspect item</ContextMenuItem></ContextMenuContent></ContextMenu>;
}
