import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, posix, relative } from "node:path";

import { CONFIG_FILE, hasConfig, readConfig, writeConfig, type Config } from "../lib/config.js";
import { targetPath } from "../lib/files.js";
import { readPackageJson } from "../lib/packages.js";
import { add } from "./add.js";

interface InitOptions {
  src?: string;
  css?: string;
  alias?: string;
  registry?: string;
  install: boolean;
}

const CSS_CANDIDATES = [
  "src/index.css",
  "src/app/globals.css",
  "app/globals.css",
  "src/styles/globals.css",
  "app/app.css",
];

function detectConfig(cwd: string, options: InitOptions): Config {
  const srcDir = options.src ?? (existsSync(join(cwd, "src")) ? "src" : ".");
  const css =
    options.css ??
    CSS_CANDIDATES.find((file) => existsSync(join(cwd, file))) ??
    posix.join(srcDir, "index.css");

  return { srcDir, css, alias: options.alias ?? "@", registry: options.registry };
}

/** Adds the theme import right after the Tailwind import. */
function linkTheme(cwd: string, config: Config) {
  const cssFile = join(cwd, config.css);
  const css = existsSync(cssFile) ? readFileSync(cssFile, "utf8") : "";
  if (css.includes("ozui.css")) return;

  const themeImport = '@import "./ozui.css";';
  const tailwind = /@import\s+["']tailwindcss["'][^;]*;/;
  const next = tailwind.test(css)
    ? css.replace(tailwind, (line) => `${line}\n${themeImport}`)
    : `@import "tailwindcss";\n${themeImport}\n${css}`;

  mkdirSync(dirname(cssFile), { recursive: true });
  writeFileSync(cssFile, next);
  console.log(`  updated  ${relative(cwd, cssFile)}`);
}

export async function init(cwd: string, options: InitOptions) {
  const packages = readPackageJson(cwd);

  if (hasConfig(cwd)) {
    console.log(`Using existing ${CONFIG_FILE}`);
  } else {
    writeConfig(cwd, detectConfig(cwd, options));
    console.log(`  wrote    ${CONFIG_FILE}`);
  }

  const config = readConfig(cwd);
  await add(cwd, ["utils", "theme"], { registry: options.registry, install: options.install });
  linkTheme(cwd, config);

  console.log(`\nDone. Theme: ${relative(cwd, targetPath(cwd, config, "styles/ozui.css"))}`);
  console.log(`Check that "${config.alias}/*" points to "${config.srcDir}/*" in your tsconfig and bundler.`);
  if (!("tailwindcss" in packages)) {
    console.log("Tailwind CSS v4 is not installed yet: https://tailwindcss.com/docs/installation");
  }
  console.log("Next: ozui add button");
}
