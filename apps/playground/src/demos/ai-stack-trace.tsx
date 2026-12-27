import { StackTrace } from "@/components/ai/stack-trace";
export default function Demo() { return <StackTrace frames={["TypeError: value is undefined", "at renderPanel (panel.tsx:42)", "at App (app.tsx:18)"]} />; }
