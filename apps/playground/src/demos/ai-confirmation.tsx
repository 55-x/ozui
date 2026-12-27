import { Confirmation } from "@/components/ai/confirmation";
export default function Demo() { return <Confirmation title="Apply these changes?" description="This updates 3 files in the current project." onCancel={() => undefined} onConfirm={() => undefined} />; }
