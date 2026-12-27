import { Button } from "@/components/ui/button";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupTextarea } from "@/components/ui/input-group";

export default function InputGroupDemo() {
  return <div className="grid max-w-lg gap-5"><InputGroup><InputGroupAddon align="start">https://</InputGroupAddon><InputGroupInput aria-label="Website" placeholder="example.com" /><InputGroupButton size="sm" variant="secondary">Visit</InputGroupButton></InputGroup><InputGroup><InputGroupTextarea aria-label="Message" placeholder="Write a message…" rows={3} /><InputGroupAddon align="end"><Button size="sm">Send</Button></InputGroupAddon></InputGroup></div>;
}
