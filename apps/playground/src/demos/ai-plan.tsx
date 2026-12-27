import { Plan } from "@/components/ai/plan";
export default function Demo() { return <Plan steps={[{ title: "Read the request", status: "complete" }, { title: "Update the components", status: "active", description: "Add the requested patterns." }, { title: "Run checks", status: "pending" }]} />; }
