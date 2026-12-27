import { Field, FieldDescription, FieldError, FieldLabel, FieldSeparator } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function FieldDemo() {
  return <div className="grid max-w-md gap-5"><Field><FieldLabel htmlFor="field-email">Email</FieldLabel><Input id="field-email" type="email" placeholder="you@example.com" /><FieldDescription>Used for account notifications.</FieldDescription></Field><Field><FieldLabel htmlFor="field-error">Workspace name</FieldLabel><Input id="field-error" aria-invalid="true" defaultValue="" /><FieldError>A workspace name is required.</FieldError></Field><FieldSeparator>or continue with</FieldSeparator></div>;
}
