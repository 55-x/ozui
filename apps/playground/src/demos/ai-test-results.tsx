import { TestResults } from "@/components/ai/test-results";
export default function Demo() { return <TestResults passed={24} failed={1} output="FAIL Button › disabled state\nExpected: true\nReceived: false" />; }
