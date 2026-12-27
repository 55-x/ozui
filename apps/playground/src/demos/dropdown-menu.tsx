import { useState } from "react";

import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export default function DropdownMenuDemo() {
  const [showStatus, setShowStatus] = useState(true);
  return <DropdownMenu><DropdownMenuTrigger render={<Button variant="outline" />}>Open actions</DropdownMenuTrigger><DropdownMenuContent><DropdownMenuLabel>Project</DropdownMenuLabel><DropdownMenuItem>Rename</DropdownMenuItem><DropdownMenuCheckboxItem checked={showStatus} onCheckedChange={setShowStatus}>Show status</DropdownMenuCheckboxItem><DropdownMenuSeparator /><DropdownMenuItem disabled>Archive unavailable</DropdownMenuItem></DropdownMenuContent></DropdownMenu>;
}
