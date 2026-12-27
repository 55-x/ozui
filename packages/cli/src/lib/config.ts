import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export interface Config {
  /** Folder that the import alias points to, e.g. "src". */
  srcDir: string;
  /** Import alias prefix, e.g. "@". */
  alias: string;
  /** Global stylesheet that imports Tailwind. */
  css: string;
  /** Optional URL or file path of a custom registry. */
  registry?: string;
}

export const CONFIG_FILE = "ozui.json";

export function hasConfig(cwd: string) {
  return existsSync(join(cwd, CONFIG_FILE));
}

export function readConfig(cwd: string): Config {
  if (!hasConfig(cwd)) throw new Error(`No ${CONFIG_FILE} found. Run "ozui init" first.`);
  return JSON.parse(readFileSync(join(cwd, CONFIG_FILE), "utf8")) as Config;
}

export function writeConfig(cwd: string, config: Config) {
  writeFileSync(join(cwd, CONFIG_FILE), JSON.stringify(config, null, 2) + "\n");
}
