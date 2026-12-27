import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";

import type { Config } from "./config.js";

/** Maps a registry path (ui/button.tsx) to its place in the user's project. */
export function targetPath(cwd: string, config: Config, path: string) {
  const [folder, file] = path.split("/") as [string, string];
  if (folder === "styles") return join(cwd, dirname(config.css), file);
  if (folder === "ui") return join(cwd, config.srcDir, "components/ui", file);
  if (folder === "ai") return join(cwd, config.srcDir, "components/ai", file);
  if (folder === "hooks") return join(cwd, config.srcDir, "hooks", file);
  return join(cwd, config.srcDir, "lib", file);
}

/** Points the registry's "@/" imports at the project's alias. */
export function rewriteImports(content: string, alias: string) {
  return content.replaceAll('from "@/', `from "${alias}/`);
}

export function writeItemFile(
  cwd: string,
  config: Config,
  file: { path: string; content: string },
  overwrite = false,
) {
  const target = targetPath(cwd, config, file.path);
  const label = relative(cwd, target);

  if (existsSync(target) && !overwrite) {
    console.log(`  skipped  ${label} (already exists)`);
    return;
  }

  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, rewriteImports(file.content, config.alias));
  console.log(`  wrote    ${label}`);
}
