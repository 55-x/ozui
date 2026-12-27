import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
export const Pagination = (p: React.ComponentProps<"nav">) => <nav aria-label="pagination" {...p} />;
export const PaginationContent = ({ className, ...p }: React.ComponentProps<"ul">) => <ul className={cn("flex items-center gap-1", className)} {...p} />;
export const PaginationItem = (p: React.ComponentProps<"li">) => <li {...p} />;
export function PaginationLink({ active, ...props }: React.ComponentProps<typeof Button> & { active?: boolean }) { return <Button variant={active ? "outline" : "ghost"} size="icon" aria-current={active ? "page" : undefined} {...props} />; }
export const PaginationPrevious = (p: React.ComponentProps<typeof PaginationLink>) => <PaginationLink aria-label="Go to previous page" {...p}>Previous</PaginationLink>;
export const PaginationNext = (p: React.ComponentProps<typeof PaginationLink>) => <PaginationLink aria-label="Go to next page" {...p}>Next</PaginationLink>;
