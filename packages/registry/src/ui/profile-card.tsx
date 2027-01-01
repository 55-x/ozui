import { Mail } from "lucide-react";
import type { MouseEventHandler } from "react";

import { cn } from "@/lib/utils";

export type ProfileCardLinks = {
  github: string;
  x: string;
  discord: string;
  email: string;
};

export type ProfileCardProps = {
  avatar?: string;
  name?: string;
  status?: string;
  links?: Partial<ProfileCardLinks>;
  buttonAction?: MouseEventHandler<HTMLButtonElement>;
  className?: string;
};

const defaultLinks: ProfileCardLinks = {
  github: "https://github.com/",
  x: "https://x.com/",
  discord: "https://discord.com/",
  email: "mailto:hello@example.com",
};

function GitHubMark() {
  return <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[18px] fill-current"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.07c-3.1.67-3.76-1.32-3.76-1.32-.51-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.69 2.6 1.2 3.23.91.1-.71.39-1.2.7-1.48-2.47-.28-5.07-1.24-5.07-5.51 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3 0 4.28-2.6 5.22-5.08 5.5.4.35.75 1.02.75 2.06v3.09c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" /></svg>;
}

function XMark() {
  return <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[18px] fill-current"><path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.4L5.58 22H2.44l7.25-8.29L1.8 2h6.4l4.43 6.77L18.9 2Zm-1.1 17.86h1.73L7.27 4.03H5.4L17.8 19.86Z" /></svg>;
}

function DiscordMark() {
  return <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[18px] fill-current"><path d="M19.73 5.34a18.4 18.4 0 0 0-4.56-1.4l-.57 1.17a17.1 17.1 0 0 0-5.2 0l-.57-1.17a18.4 18.4 0 0 0-4.56 1.4C1.38 9.57.6 13.7.99 17.78a18.5 18.5 0 0 0 5.6 2.83l1.2-1.95a12 12 0 0 1-1.88-.9l.46-.36c3.62 1.67 7.55 1.67 11.12 0l.47.36c-.6.35-1.23.66-1.88.9l1.2 1.95a18.5 18.5 0 0 0 5.6-2.83c.46-4.74-.79-8.83-3.15-12.44ZM8.8 15.5c-1.09 0-1.98-1-1.98-2.22 0-1.23.87-2.23 1.98-2.23 1.12 0 2 .99 1.98 2.23 0 1.23-.87 2.22-1.98 2.22Zm6.4 0c-1.1 0-1.98-1-1.98-2.22 0-1.23.87-2.23 1.98-2.23 1.12 0 2 .99 1.98 2.23 0 1.23-.86 2.22-1.98 2.22Z" /></svg>;
}

export function ProfileCard({
  avatar = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&h=160&q=80",
  name = "adam",
  status = "🎉 socl is back :D",
  links,
  buttonAction,
  className,
}: ProfileCardProps) {
  const socialLinks = { ...defaultLinks, ...links };

  return (
    <article
      className={cn(
        "w-full max-w-[480px] rounded-[18px] border border-border bg-card px-5 pb-5 pt-3 font-sans text-card-foreground dark:border-white/[0.045] dark:bg-[#1c1c1d] dark:text-white dark:bg-[radial-gradient(ellipse_78%_58%_at_50%_0%,rgba(91,91,95,.26),transparent_76%)]",
        className,
      )}
      style={{ fontFamily: 'Onest, ui-sans-serif, system-ui, sans-serif' }}
    >
      <header className="flex min-w-0 items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="relative size-12 shrink-0">
            <img src={avatar} alt={`${name}'s avatar`} className="size-12 rounded-full object-cover" />
            <span aria-label="Do not disturb" title="Do not disturb" className="absolute -bottom-0.5 -right-0.5 grid size-[18px] place-items-center rounded-full border-[3px] border-card bg-[#f23f43] dark:border-[#1c1c1d]">
              <span aria-hidden="true" className="h-[2px] w-[8px] rounded-full bg-white" />
            </span>
          </div>
          <div className="min-w-0">
            <p className="truncate text-base font-semibold leading-5 text-foreground dark:text-white">{name}</p>
            <p className="truncate text-sm leading-5 text-muted-foreground">{status}</p>
          </div>
        </div>

        <nav aria-label={`${name} social links`} className="flex shrink-0 items-center gap-[22px] text-muted-foreground">
          <a href={socialLinks.github} aria-label="GitHub" className="rounded-sm transition-colors duration-150 hover:text-foreground dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"><GitHubMark /></a>
          <a href={socialLinks.x} aria-label="X" className="rounded-sm transition-colors duration-150 hover:text-foreground dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"><XMark /></a>
          <a href={socialLinks.discord} aria-label="Discord" className="rounded-sm transition-colors duration-150 hover:text-foreground dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"><DiscordMark /></a>
          <a href={socialLinks.email} aria-label="Email" className="rounded-sm transition-colors duration-150 hover:text-foreground dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"><Mail aria-hidden="true" className="size-[18px]" /></a>
        </nav>
      </header>

      <p className="mt-5 text-[17px] leading-[1.7] text-foreground/85">
        i build discord bots, web apps and desktop software. the biggest is{" "}
        <a href="https://greed.best" className="underline decoration-muted-foreground/70 decoration-1 underline-offset-4 transition-colors duration-150 hover:text-foreground dark:hover:text-white focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">greed</a>, running in 361k servers. studying computer science in{" "}
        <span className="underline decoration-dotted decoration-muted-foreground/70 decoration-1 underline-offset-4">london</span>.
      </p>

      <button
        type="button"
        onClick={buttonAction}
        className="mt-5 rounded-[10px] bg-foreground/10 px-[14px] py-2 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-foreground/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:bg-white/10 dark:text-neutral-200 dark:hover:bg-white/[0.15]"
      >
        commissions
      </button>
    </article>
  );
}
