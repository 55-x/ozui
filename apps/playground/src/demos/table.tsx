import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function TableDemo() {
  return <Table><TableCaption>Recent project activity</TableCaption><TableHeader><TableRow><TableHead>Project</TableHead><TableHead>Status</TableHead><TableHead className="text-end">Updated</TableHead></TableRow></TableHeader><TableBody><TableRow><TableCell>Website refresh</TableCell><TableCell>In review</TableCell><TableCell className="text-end">Today</TableCell></TableRow><TableRow><TableCell>Mobile app</TableCell><TableCell>Active</TableCell><TableCell className="text-end">Yesterday</TableCell></TableRow></TableBody></Table>;
}
