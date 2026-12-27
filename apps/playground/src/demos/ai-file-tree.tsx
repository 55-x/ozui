import { FileTree } from "@/components/ai/file-tree";
export default function Demo() { return <FileTree files={[{ name: "src", children: [{ name: "components", children: [{ name: "button.tsx" }, { name: "dialog.tsx" }] }, { name: "app.tsx" }] }, { name: "README.md" }]} />; }
