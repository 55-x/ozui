import { Spinner } from "@/components/ui/spinner";

export default function SpinnerDemo() {
  return <div className="flex items-center gap-5"><Spinner /><Spinner className="size-6 text-primary" /><span className="inline-flex items-center gap-2"><Spinner aria-label="Saving" />Saving changes</span></div>;
}
