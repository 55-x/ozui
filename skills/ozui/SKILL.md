---
name: ozui
description: Use and extend ozui, a copy-in React, TypeScript and Tailwind component library with its own CLI. Use this skill whenever a project has an ozui.json file, the user mentions ozui, "ozui add" or "ozui init", or the work is inside the ozui repository. That covers building screens, forms, cards or dialogs with its components, theming, fixing or updating installed components, and adding new ones to the registry, even if the user doesn't name a component. Not for shadcn/ui projects, which use components.json.
allowed-tools: Bash(npx --no ozui info *), Bash(npx --no ozui list *), Bash(npx --no ozui view *)
---

# ozui

Components are copied into the project as source code. After that the project owns them,
so the local file is the truth, even where it differs from this skill.

## ozui is not shadcn/ui

They look alike, so habits from shadcn produce code that does not compile.

| shadcn habit | ozui |
| --- | --- |
| `components.json` | `ozui.json` |
| `npx shadcn@latest add` | `npx --no ozui add` |
| `variant="default"` | `variant="primary"` (already the default) |
| `size="default"` | `size="md"` (already the default) |
| `asChild` | `render` on Base UI parts, including `Button` |
| `DialogHeader`, `DialogFooter`, `CardAction` | do not exist |
| `popover`, `chart-*`, `sidebar` colors | defined in the theme |

## Running the CLI

Run only the copy installed in the project: `npx --no ozui`, `pnpm exec ozui`,
`yarn ozui` or `bunx --no-install ozui`. A bare `npx ozui` can download whatever package
holds that name on npm. If the CLI is not installed, ask the user how to install it.

## Project context

Before writing code (outside the ozui repository itself), run:

```bash
npx --no ozui info
```

- `initialized`: if false, run `init` only when the user wants ozui set up. It edits
  their stylesheet and installs packages.
- `imports`: use these prefixes. Don't assume `@/`.
- `paths`: where components, utils and the theme live.
- `installed` and `available`: what you can import now, and what you can add.
- `framework`: in `next`, files that use hooks or event handlers need `"use client"`.
- `packageManager`: use it for any other installs.

## Principles

1. Use an existing component before writing custom markup.
2. Compose: a settings panel is `Card` + `Input` + `Button`.
3. Use a variant or size before adding classes.
4. Use theme tokens (`bg-primary`, `text-muted-foreground`), never raw colors.

## Critical rules

Read the linked file for wrong and right examples.

**Composition** ([rules/composition.md](./rules/composition.md))

- Every `DialogContent` has a `DialogTitle`. Add `className="sr-only"` to hide it.
- `DialogContent` already renders a Close button. Don't add a second one.
- Custom elements use `render`: `<DialogTrigger render={<Button />}>` and
  `<Button nativeButton={false} render={<a href="/settings" />}>Settings</Button>`.
- A link that looks like a button is an `<a>` with `buttonVariants()`.
- `Button` has no loading prop. Use `disabled` and change the text.
- A `Button` in a form submits it unless you set `type="button"`.
- Every `Input` has a `<label>` or an `aria-label`.

**Styling** ([rules/styling.md](./rules/styling.md))

- `className` is for layout. Colors come from variants and tokens.
- Use `flex` with `gap-*`, not `space-x-*` or `space-y-*`.
- No `dark:` color overrides and no `z-index` on dialogs.
- Join conditional classes with `cn()`.

## Choosing a component

| Need | Use |
| --- | --- |
| Action | `Button` |
| Status or tag | `Badge` |
| Grouped content | `Card` and its parts |
| One line of text input | `Input` |
| Modal task or confirmation | `Dialog` |

The registry also includes form controls, menus, disclosures, overlays, data display,
composites, and AI patterns. Check `available` before importing: it lists all current UI and
AI items along with hooks and support files. If a needed item is missing, say so, then build
it locally with `@base-ui/react` and theme tokens, or add it to the registry
([registry.md](./registry.md)). Don't import a file that doesn't exist, and don't pull in
shadcn to fill the gap.

Available UI items include alert, aspect ratio, avatar, breadcrumb, bubble, empty, kbd,
label, marker, message, native select, separator, skeleton, spinner, table, textarea,
typography, checkbox, radio group, switch, slider, toggle, toggle group, progress, tabs,
field, input group, input OTP, button group, item, accordion, collapsible, popover, tooltip,
hover card, select, dropdown menu, context menu, menubar, navigation menu, alert dialog,
sheet, drawer, toast, direction, scroll area, combobox, command, calendar, date picker,
data table, pagination, carousel, chart, resizable, code block, attachment, message scroller,
questionnaire, trace, profile-card, and sidebar.

AI items include chain of thought, plan, queue, reasoning, sources, stack trace, subagent,
task, terminal, test results, tool, suggestion, checkpoint, confirmation, context, file tree,
inline citation, prompt input, model selector, message, and chat. AI patterns use plain React
props and callbacks and do not require an AI SDK.

## Key pattern: a form in a dialog

```tsx
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

export function RenameProject({ name, onRename }: { name: string; onRename: (name: string) => void }) {
  const [open, setOpen] = useState(false);

  function save(data: FormData) {
    onRename(String(data.get("name")));
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="outline" />}>Rename</DialogTrigger>
      <DialogContent>
        <DialogTitle>Rename project</DialogTitle>
        <form action={save} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="project-name" className="text-sm font-medium">
              Name
            </label>
            <Input id="project-name" name="name" defaultValue={name} required />
          </div>
          <div className="flex justify-end gap-2">
            <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
            <Button type="submit">Save name</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
```

## Workflow

1. Run `info`.
2. Add what is missing: `npx --no ozui add <name...>`. Never import before adding.
3. Read each installed component you will use. The project may have changed it.
4. Write the code, following the rules above.
5. Run the project's typecheck and build, and fix what they report.

## Updating an installed component

`add` skips files that exist, so local edits are safe. To bring in registry changes:

1. `npx --no ozui view <name>` prints the registry version without writing.
2. Compare it with the local file and merge by hand, keeping local edits.

Use `--overwrite` only after the user agrees to lose those edits.

## References

- [rules/composition.md](./rules/composition.md): dialogs, cards, forms, links, loading
- [rules/styling.md](./rules/styling.md): tokens, variants, spacing, dark mode
- [cli.md](./cli.md): commands, flags, `ozui.json`, errors
- [customization.md](./customization.md): theme, new colors, new variants
- [registry.md](./registry.md): adding components inside the ozui repository
