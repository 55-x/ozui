import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip } from "@/components/ui/chart";
const data = [{ day: "Mon", visits: 18 }, { day: "Tue", visits: 32 }, { day: "Wed", visits: 25 }, { day: "Thu", visits: 44 }];
export default function Demo() { return <ChartContainer><BarChart data={data}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="day" /><YAxis /><ChartTooltip /><Bar dataKey="visits" fill="var(--color-primary)" radius={4} /></BarChart></ChartContainer>; }
