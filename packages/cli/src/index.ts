#!/usr/bin/env node
import { resolve } from "node:path";
import { parseArgs } from "node:util";

import { add } from "./commands/add.js";
import { info } from "./commands/info.js";
import { init } from "./commands/init.js";
import { list } from "./commands/list.js";
import { view } from "./commands/view.js";

const HELP = `ozui - copy components into your project

Usage
  ozui init                 set up ozui in the current project
  ozui add <name...>        add components, hooks, or AI patterns
  ozui add --all            add every registry item
  ozui list                 show available registry items
  ozui info                 print project details as JSON
  ozui view <name...>       print registry source without writing

Options
  --cwd <dir>               project directory
  --src <dir>               (init) source folder, e.g. src
  --css <file>              (init) global stylesheet
  --alias <prefix>          (init) import alias, default @
  --registry <url|file>     use another registry
  --overwrite               (add) replace existing files
  --all                     (add) add every registry item
  --skip-install            don't install npm packages
  -h, --help                show this help`;

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      cwd: { type: "string" },
      src: { type: "string" },
      css: { type: "string" },
      alias: { type: "string" },
      registry: { type: "string" },
      overwrite: { type: "boolean" },
      all: { type: "boolean" },
      "skip-install": { type: "boolean" },
      help: { type: "boolean", short: "h" },
    },
  });

  const [command, ...names] = positionals;
  if (values.help || !command) return console.log(HELP);

  const cwd = resolve(values.cwd ?? process.cwd());
  const install = !values["skip-install"];

  switch (command) {
    case "init":
      return init(cwd, { ...values, install });
    case "add":
      return add(cwd, names, { registry: values.registry, overwrite: values.overwrite, install, all: values.all });
    case "list":
      return list(cwd, values.registry);
    case "info":
      return info(cwd, values.registry);
    case "view":
      return view(cwd, names, values.registry);
    default:
      throw new Error(`Unknown command "${command}". Run "ozui --help".`);
  }
}

main().catch((error: unknown) => {
  console.error(`Error: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
});
