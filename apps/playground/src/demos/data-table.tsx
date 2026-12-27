import { DataTable } from "@/components/ui/data-table";
type Row = { name: string; status: string };
const columns = [{ accessorKey: "name", header: "Project" }, { accessorKey: "status", header: "Status" }];
export default function Demo() { return <DataTable columns={columns} data={[{ name: "ozui", status: "Active" }, { name: "Playground", status: "Ready" }]} />; }
