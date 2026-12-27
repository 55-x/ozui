import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export default function CardDemo() {
  return <div className="flex flex-col gap-5"><Card size="md" className="max-w-lg"><CardHeader><CardTitle>Project overview</CardTitle><CardDescription>A card with a header action and supporting content.</CardDescription><CardAction><Button variant="outline" size="sm">Manage</Button></CardAction></CardHeader><CardContent><p className="text-sm">Keep related information and actions together.</p></CardContent><CardFooter><Button>Open project</Button><Button variant="ghost">Dismiss</Button></CardFooter></Card><Card size="sm" className="max-w-lg"><CardHeader><CardTitle>Compact card</CardTitle><CardDescription>Small size uses tighter spacing.</CardDescription></CardHeader><CardContent>Still includes the same card parts.</CardContent></Card></div>;
}
