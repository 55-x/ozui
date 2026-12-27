import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

export default function AlertDialogDemo() {
  return <AlertDialog><AlertDialogTrigger render={<Button variant="destructive" />}>Delete workspace</AlertDialogTrigger><AlertDialogContent><AlertDialogHeader><AlertDialogTitle>Delete this workspace?</AlertDialogTitle><AlertDialogDescription>This action cannot be undone. All projects and members will be removed.</AlertDialogDescription></AlertDialogHeader><AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction variant="destructive">Delete workspace</AlertDialogAction></AlertDialogFooter></AlertDialogContent></AlertDialog>;
}
