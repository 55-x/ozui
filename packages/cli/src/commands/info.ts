import { existsSync, readdirSync } from "node:fs";
import { join, posix, relative, sep } from "node:path";

import { hasConfig, readConfig } from "../lib/config.js";
import { targetPath } from "../lib/files.js";
import { detectPackageManager, readPackageJson } from "../lib/packages.js";
import { loadRegistry } from "../lib/registry.js";

/** Prints what a person or an AI agent needs to know before writing code. */
export async function info(cwd: string, source?: string) {
  const packages = readPackageJson(cwd);
  const config = hasConfig(cwd) ? readConfig(cwd) : undefined;
  const registry = await loadRegistry(source ?? config?.registry, cwd);

  const project = {
    initialized: Boolean(config),
    framework: "next" in packages ? "next" : "vite" in packages ? "vite" : "unknown",
    packageManager: detectPackageManager(cwd),
    available: registry.items.map(({ name, type, description }) => ({ name, type, description })),
  };

  if (!config) return console.log(JSON.stringify(project, null, 2));

  const path = (file: string) =>
    relative(cwd, targetPath(cwd, config, file)).split(sep).join("/");
  const utils = path("lib/utils.ts");
  const ui = posix.join(config.srcDir, "components/ui");
  const uiDir = join(cwd, ui);
  const ai = posix.join(config.srcDir, "components/ai");
  const aiDir = join(cwd, ai);
  const hooks = posix.join(config.srcDir, "hooks");
  const hooksDir = join(cwd, hooks);

  console.log(
    JSON.stringify(
      {
        ...project,
        config,
        imports: {
          ui: `${config.alias}/components/ui`,
          ai: `${config.alias}/components/ai`,
          hooks: `${config.alias}/hooks`,
          utils: `${config.alias}/lib/utils`,
        },
        paths: { ui, ai, hooks, utils, theme: path("styles/ozui.css"), css: config.css },
        installed: {
          ui: installedNames(uiDir),
          ai: installedNames(aiDir, "ai-"),
          hooks: installedNames(hooksDir),
        },
      },
      null,
      2,
    ),
  );
}

function installedNames(directory: string, prefix = "") {
  return existsSync(directory)
    ? readdirSync(directory)
        .filter((file) => /\.(tsx?|css)$/.test(file))
        .map((file) => `${prefix}${file.replace(/\.(tsx?|css)$/, "")}`)
    : [];
}
