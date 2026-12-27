"use client";
import { MessageScrollerProvider, MessageScroller, MessageScrollerViewport, MessageScrollerContent, MessageScrollerItem } from "@/components/ui/message-scroller";
import { MessageGroup } from "@/components/ui/message";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { PromptInput } from "@/components/ai/prompt-input";
export type ChatMessage = { id: string; role: "assistant" | "user"; content: React.ReactNode };
export function AIChat({ messages, value, onValueChange, onSubmit }: { messages: ChatMessage[]; value: string; onValueChange: (value: string) => void; onSubmit?: () => void }) { return <div className="flex h-[28rem] max-w-xl flex-col gap-3"><MessageScrollerProvider><MessageScroller className="min-h-0 flex-1"><MessageScrollerViewport><MessageScrollerContent><MessageGroup>{messages.map(message => <MessageScrollerItem key={message.id} messageId={message.id}><Bubble><BubbleContent align={message.role === "user" ? "end" : "start"} variant={message.role === "user" ? "primary" : "muted"}>{message.content}</BubbleContent></Bubble></MessageScrollerItem>)}</MessageGroup></MessageScrollerContent></MessageScrollerViewport></MessageScroller></MessageScrollerProvider><PromptInput value={value} onChange={onValueChange} onSubmit={onSubmit} /></div>; }
