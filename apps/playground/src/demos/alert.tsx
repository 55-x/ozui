import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export default function AlertDemo() {
  return <div className="grid max-w-xl gap-4"><Alert><span aria-hidden="true">✓</span><AlertTitle>Changes saved</AlertTitle><AlertDescription>Your profile is up to date.</AlertDescription><AlertAction><Button size="sm" variant="outline">View profile</Button></AlertAction></Alert><Alert variant="destructive"><span aria-hidden="true">!</span><AlertTitle>Upload failed</AlertTitle><AlertDescription>Check your connection and try again.</AlertDescription></Alert></div>;
}
