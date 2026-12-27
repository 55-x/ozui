import { Terminal } from "@/components/ai/terminal";
export default function Demo() { return <Terminal command="npm run typecheck" output={'> typecheck\n> tsc --noEmit\n\nDone in 1.2s'} />; }
