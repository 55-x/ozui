import { Button } from "@/components/ui/button";
import { ButtonGroup, ButtonGroupSeparator } from "@/components/ui/button-group";

export default function ButtonGroupDemo() {
  return <div className="grid gap-4"><ButtonGroup aria-label="Document actions"><Button variant="outline">Copy</Button><ButtonGroupSeparator /><Button variant="outline">Share</Button><ButtonGroupSeparator /><Button variant="outline">More</Button></ButtonGroup><ButtonGroup orientation="vertical" aria-label="Vertical actions"><Button>Save</Button><Button variant="outline">Cancel</Button></ButtonGroup></div>;
}
