import { Button } from "@/components/ui/button";
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHandle, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";

export default function DrawerDemo() {
  return <Drawer><DrawerTrigger render={<Button variant="outline" />}>Open drawer</DrawerTrigger><DrawerContent><DrawerHandle /><DrawerHeader><DrawerTitle>Share this project</DrawerTitle><DrawerDescription>Invite a teammate to collaborate with you.</DrawerDescription></DrawerHeader><div className="py-4 text-sm">Project link: example.com/project</div><DrawerFooter><Button>Copy link</Button><DrawerClose render={<Button variant="outline" />}>Close</DrawerClose></DrawerFooter></DrawerContent></Drawer>;
}
