import { ProfileCard } from "@/components/ui/profile-card";

export default function ProfileCardDemo() {
  return (
    <div className="flex min-h-64 items-center justify-center rounded-xl bg-muted p-4 sm:p-8">
      <ProfileCard
        links={{
          github: "https://github.com/",
          x: "https://x.com/",
          discord: "https://discord.com/",
          email: "mailto:hello@example.com",
        }}
        buttonAction={() => window.open("mailto:hello@example.com", "_self")}
      />
    </div>
  );
}
