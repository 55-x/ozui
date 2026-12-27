import { hasConfig, readConfig } from "../lib/config.js";
import { loadRegistry } from "../lib/registry.js";

export async function list(cwd: string, source?: string) {
  const configured = hasConfig(cwd) ? readConfig(cwd).registry : undefined;
  const registry = await loadRegistry(source ?? configured, cwd);

  for (const item of registry.items) {
    console.log(`${item.name.padEnd(24)}${item.type.padEnd(8)}${item.description ?? ""}`);
  }
}
