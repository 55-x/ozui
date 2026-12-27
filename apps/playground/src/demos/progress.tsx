import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from "@/components/ui/progress";

export default function ProgressDemo() {
  return <div className="grid max-w-md gap-5"><Progress value={64} aria-label="Upload progress"><div className="flex justify-between"><ProgressLabel>Uploading files</ProgressLabel><ProgressValue /></div><ProgressTrack><ProgressIndicator /></ProgressTrack></Progress><Progress aria-label="Waiting progress" value={null}><ProgressTrack><ProgressIndicator /></ProgressTrack></Progress></div>;
}
