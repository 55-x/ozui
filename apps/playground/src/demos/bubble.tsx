import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "@/components/ui/bubble";

export default function BubbleDemo() {
  return <BubbleGroup className="max-w-lg rounded-xl border bg-card p-5"><Bubble><BubbleContent>Could you check the latest build?</BubbleContent></Bubble><Bubble><BubbleContent variant="muted" align="end">It passes typecheck and production build.</BubbleContent></Bubble><Bubble><BubbleContent variant="outline">I’ll review the accessibility run too.</BubbleContent><BubbleReactions aria-label="Reactions">👍 2</BubbleReactions></Bubble></BubbleGroup>;
}
