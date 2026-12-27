"use client";
import { Message, MessageAvatar, MessageContent, MessageHeader, MessageFooter } from "@/components/ui/message";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
export function AIMessage({ children, role = "assistant", onCopy }: { children: React.ReactNode; role?: string; onCopy?: () => void }) { return <Message><MessageAvatar aria-hidden="true" className="grid place-items-center">✦</MessageAvatar><MessageContent><MessageHeader>{role}</MessageHeader><Bubble><BubbleContent variant="muted">{children}</BubbleContent></Bubble><MessageFooter><Tooltip><TooltipTrigger render={<Button variant="ghost" size="sm" onClick={onCopy} />}>Copy</TooltipTrigger><TooltipContent>Copy response</TooltipContent></Tooltip></MessageFooter></MessageContent></Message>; }
