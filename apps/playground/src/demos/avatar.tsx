import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function AvatarDemo() {
  return <div className="flex items-center gap-4"><Avatar><AvatarImage src="https://i.pravatar.cc/80?img=12" alt="Profile photo" /><AvatarFallback>AM</AvatarFallback></Avatar><Avatar className="size-12"><AvatarImage src="/missing-avatar.png" alt="" /><AvatarFallback>JL</AvatarFallback></Avatar><Avatar className="size-8"><AvatarFallback>+3</AvatarFallback></Avatar></div>;
}
