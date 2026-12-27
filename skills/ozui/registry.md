# Adding a component to the registry

For work inside the ozui repository.

```
packages/registry/
├── registry.json       item list
├── scripts/build.ts    checks items and writes packages/cli/registry.json
└── src/{ui,lib,styles}
```

## Rules for source files

The CLI copies these files into other people's projects, so:

- Import other items as `@/lib/<name>`, `@/components/ui/<name>`, or
  `@/components/ai/<name>`, with double quotes.
  The CLI rewrites only `from "@/`. Relative and single-quoted imports break there.
- One file per path, no subfolders: `ui/`, `lib/`, `hooks/`, `ai/` or `styles/`, then
  `name.ts(x)` or `name.css`. Hook files install under the project's `hooks/` folder.
- AI item names start with `ai-`; their source files live in `ai/` and install under
  `components/ai/` (for example, `ai-message` uses `ai/message.tsx`).
- Start the file with `"use client"` if it uses hooks or a client-only library.
- Use theme tokens only. Add a new token to `styles/ozui.css`.
- Accept `className` and merge it with `cn()`. Pass other props through.
- Use `cva` for variants, and call the default one `primary`.
- Keyboard use and a visible focus ring must work. For behavior such as menus or
  selects, build on `@base-ui/react`.

## Steps

1. Create `packages/registry/src/ui/<name>.tsx`.
2. Add an entry to `registry.json`:

   ```json
   {
     "name": "textarea",
     "type": "ui",
     "description": "Multi-line text input",
     "files": ["ui/textarea.tsx"],
     "registryDependencies": ["utils"]
   }
   ```

   `dependencies` lists npm package names and may pin a compatible version range when an
   upstream major release changes its API (for example, `@tanstack/react-table@^8.21.3`).
   Add any new package to the registry's `devDependencies` too. Leave out `react`.
3. Add a dedicated demo in `apps/playground/src/demos/`; the playground discovers demos with
   `import.meta.glob` and includes light and dark mode.
4. From the repository root: `npm run build && npm run typecheck`.
5. Update the component table in `skills/ozui/SKILL.md`.
6. Test as a user would: `npm pack -w ozui`, install the tarball in a scratch app, run
   `add <name>`, and build the app.
