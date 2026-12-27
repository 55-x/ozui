import { Context } from "@/components/ai/context";
export default function Demo() { return <p className="max-w-md leading-8">This answer uses <Context label="project context" value="12 files" description="Relevant source and documentation" progress={68} /> from the workspace.</p>; }
