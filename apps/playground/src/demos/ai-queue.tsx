import { Queue } from "@/components/ai/queue";
export default function Demo() { return <Queue items={[{ label: "Index documents", status: "Running" }, { label: "Summarize results" }, { label: "Draft response" }]} />; }
