import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverClose, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";

export default function PopoverDemo() {
  return <Popover><PopoverTrigger render={<Button variant="outline" />}>Edit profile</PopoverTrigger><PopoverContent><PopoverTitle>Profile name</PopoverTitle><PopoverDescription>Change how your name appears to teammates.</PopoverDescription><Input aria-label="Profile name" className="mt-3" defaultValue="Jordan Lee" /><div className="mt-3 flex justify-end"><PopoverClose render={<Button size="sm" />}>Save</PopoverClose></div></PopoverContent></Popover>;
}
