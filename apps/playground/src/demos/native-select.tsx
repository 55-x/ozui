import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from "@/components/ui/native-select";

export default function NativeSelectDemo() {
  return <div className="grid max-w-sm gap-4"><Label htmlFor="native-fruit">Choose a fruit</Label><NativeSelect id="native-fruit" defaultValue="apple"><NativeSelectOption value="">Select a fruit</NativeSelectOption><NativeSelectOptGroup label="Popular"><NativeSelectOption value="apple">Apple</NativeSelectOption><NativeSelectOption value="banana">Banana</NativeSelectOption></NativeSelectOptGroup><NativeSelectOption value="plum">Plum</NativeSelectOption></NativeSelect><NativeSelect aria-label="Disabled select" disabled defaultValue="plum"><NativeSelectOption value="plum">Plum</NativeSelectOption></NativeSelect></div>;
}
