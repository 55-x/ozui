# Installation

Install the CLI in your project first. Use `npx --no ozui` so npm only runs the local copy.

## New project

```bash
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
npm install tailwindcss @tailwindcss/vite
npm install -D @types/node
```

Add Tailwind and the `@` alias to `vite.config.ts`:

```ts
import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "./src") } },
});
```

Add the alias to `compilerOptions` in both `tsconfig.json` and `tsconfig.app.json`:

```json
"paths": { "@/*": ["./src/*"] }
```

Replace the contents of `src/index.css` with `@import "tailwindcss";`, then:

```bash
npm install -D ozui
npx --no ozui init
npx --no ozui add button
npx --no ozui add --all
```

## Existing project

You need React 19, Tailwind CSS v4 and an import alias. Then run
`npm install -D ozui` and `npx ozui init`.

## Use a component

```tsx
import { Button } from "@/components/ui/button";

export function App() {
  return <Button variant="outline">Save changes</Button>;
}
```

## Commands

| Command | What it does |
| --- | --- |
| `ozui init` | Writes `ozui.json`, `lib/utils.ts` and the theme |
| `ozui add <name...>` | Copies registry items and installs their packages |
| `ozui add --all` | Copies every registry item |
| `ozui list` | Shows all available registry items and types |
| `ozui info` | Prints project details as JSON |
| `ozui view <name...>` | Prints registry source without writing |

Existing files are kept. Use `ozui add button --overwrite` to replace one.
AI item names use the `ai-` prefix and install under `components/ai/`; hook files install
under `hooks/`. `ozui info` reports these paths and installed items.

The registry has 66 UI components and 21 AI patterns. `ozui list` shows the full catalog,
including the utility and theme support files. `ozui add --all` copies the complete catalog
and installs its external component dependencies.

## Dark mode

Put the `dark` class on `<html>`.
