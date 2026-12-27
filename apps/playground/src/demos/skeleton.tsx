import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonDemo() {
  return <div className="flex max-w-sm items-center gap-4 rounded-lg border p-4"><Skeleton className="size-12 rounded-full" /><div className="grid flex-1 gap-2"><Skeleton className="h-4 w-2/3" /><Skeleton className="h-3 w-full" /><Skeleton className="h-3 w-4/5" /></div></div>;
}
