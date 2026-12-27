# CLI

Prefix every command with the local runner, for example `npx --no ozui`.

| Command | Writes files | What it does |
| --- | --- | --- |
| `info` | no | Prints project details as JSON |
| `list` | no | Lists all registry items and their types |
| `view <name...>` | no | Prints registry source with the project's alias |
| `init` | yes | Writes `ozui.json`, `utils.ts` and the theme, links the theme in the CSS |
| `add <name...>` | yes | Copies registry items and their dependencies, installs npm packages |
| `add --all` | yes | Copies every registry item |

## Flags

| Flag | Use |
| --- | --- |
| `--cwd <dir>` | Run against another project folder |
| `--overwrite` | With `add`: replace the files of the items you name. Ask first |
| `--all` | With `add`: add every registry item; do not combine with names |
| `--skip-install` | Print the install command instead of running it |
| `--registry <url or file>` | Use another registry |
| `--src`, `--css`, `--alias` | With `init`: override what it detects |

Use a registry only if the user names it: it decides which code lands in their project.

AI item names start with `ai-` and install to `components/ai/`. Hook files install to
`hooks/`. `info` reports available and installed UI and AI items, hooks, and their paths.

## `ozui.json`

```json
{ "srcDir": "src", "css": "src/index.css", "alias": "@" }
```

`registry` is an optional URL or file path. The alias must also be set up in the
project's `tsconfig` and bundler.

## Errors

| Message | Fix |
| --- | --- |
| `npx canceled due to missing packages` or `E404` | The CLI isn't installed. Ask the user |
| `No ozui.json found` | Run `init`, if the user wants ozui here |
| `No package.json here` | Change directory or pass `--cwd` |
| `Unknown component` | Run `list` |
| Cannot resolve `@/components/ui/...` | Set up the alias in `tsconfig` and the bundler |

There are no `search`, `docs`, `diff` or `apply` commands.
