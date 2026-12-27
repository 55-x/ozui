import { Typography, TypographyHeading, TypographyLead, TypographyList, TypographyMuted } from "@/components/ui/typography";

export default function TypographyDemo() {
  return <Typography className="max-w-2xl space-y-5"><TypographyHeading>Designing for clarity</TypographyHeading><TypographyLead>Good interfaces make the next action easy to find.</TypographyLead><p>Use consistent spacing, readable line lengths, and meaningful labels to help people move through a task.</p><TypographyList><li>Keep actions close to their context.</li><li>Use clear language for status changes.</li></TypographyList><TypographyMuted>Updated a few minutes ago</TypographyMuted></Typography>;
}
