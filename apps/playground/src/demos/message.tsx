import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Message, MessageAvatar, MessageContent, MessageFooter, MessageGroup, MessageHeader } from "@/components/ui/message";

export default function MessageDemo() {
  return <MessageGroup className="max-w-xl rounded-xl border bg-card p-5"><Message><MessageAvatar><Avatar className="size-full"><AvatarFallback>AI</AvatarFallback></Avatar></MessageAvatar><MessageContent><MessageHeader><span>Assistant</span><time>10:42</time></MessageHeader><Bubble><BubbleContent variant="muted">The report is ready to review.</BubbleContent></Bubble><MessageFooter>Delivered</MessageFooter></MessageContent></Message><Message align="end"><MessageContent><MessageHeader className="justify-end"><time>10:43</time><span>You</span></MessageHeader><Bubble><BubbleContent align="end">Thanks, I’ll take a look.</BubbleContent></Bubble></MessageContent></Message></MessageGroup>;
}
