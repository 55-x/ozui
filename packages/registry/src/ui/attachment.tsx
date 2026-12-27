import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
export function Attachment({ name, size, className, ...props }: React.ComponentProps<"a"> & { name: string; size?: string }) { return <a data-slot="attachment" className={cn(buttonVariants({ variant: "outline" }), "h-auto gap-2 px-3 py-2", className)} {...props}><span aria-hidden="true">↗</span><span>{name}</span>{size && <span className="text-muted-foreground">{size}</span>}</a>; }
