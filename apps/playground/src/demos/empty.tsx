import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";

export default function EmptyDemo() {
  return <Empty className="max-w-lg border"><EmptyHeader><EmptyMedia><span aria-hidden="true" className="text-xl">⌕</span></EmptyMedia><EmptyTitle>No projects yet</EmptyTitle><EmptyDescription>Create a project to organize your work and invite your team.</EmptyDescription></EmptyHeader><EmptyContent><Button>Create project</Button><Button variant="outline">Learn more</Button></EmptyContent></Empty>;
}
