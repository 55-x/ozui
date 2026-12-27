import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export default function TooltipDemo() {
  return <TooltipProvider><div className="flex items-center gap-4"><Tooltip><TooltipTrigger render={<Button variant="outline" />}>Hover or focus</TooltipTrigger><TooltipContent>Helpful information</TooltipContent></Tooltip><Tooltip><TooltipTrigger render={<Button variant="ghost" size="icon" aria-label="More actions" />}>⋯</TooltipTrigger><TooltipContent side="right">More actions</TooltipContent></Tooltip></div></TooltipProvider>;
}
