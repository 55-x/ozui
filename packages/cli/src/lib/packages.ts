import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LOCKFILES = [
  ["pnpm-lock.yaml", "pnpm"],
  ["yarn.lock", "yarn"],
  ["bun.lock", "bun"],
  ["bun.lockb", "bun"],
  ["package-lock.json", "npm"],
] as const;

export function readPackageJson(cwd: string) {
  const file = join(cwd, "package.json");
  if (!existsSync(file)) throw new Error("No package.json here. Run this inside your project.");
  const pkg = JSON.parse(readFileSync(file, "utf8")) as Record<string, Record<string, string>>;
  return { ...pkg.dependencies, ...pkg.devDependencies };
}

export function detectPackageManager(cwd: string): string {
  for (let dir = cwd; ; dir = dirname(dir)) {
    const match = LOCKFILES.find(([file]) => existsSync(join(dir, file)));
    if (match) return match[1];
    if (dirname(dir) === dir) return "npm";
  }
}

export function installDependencies(cwd: string, deps: string[], install: boolean) {
  const installed = readPackageJson(cwd);
  const missing = [...new Set(deps)].filter((dep) => {
    const packageName = dep.match(/^(@[^/]+\/[^@]+|[^@]+)(?:@.+)?$/)?.[1] ?? dep;
    return !(packageName in installed);
  });
  if (missing.length === 0) return;

  const manager = detectPackageManager(cwd);
  const args = [manager === "npm" ? "install" : "add", ...missing];

  if (!install) {
    console.log(`\nInstall these yourself: ${manager} ${args.join(" ")}`);
    return;
  }

  console.log(`\nInstalling ${missing.join(", ")} with ${manager}...`);
  const result = spawnSync(manager, args, {
    cwd,
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  if (result.status !== 0) throw new Error("Package installation failed.");
}
