import { hasConfig, readConfig } from "../lib/config.js";
import { rewriteImports } from "../lib/files.js";
import { loadRegistry } from "../lib/registry.js";

/** Prints registry source so it can be compared with a locally edited copy. */
export async function view(cwd: string, names: string[], source?: string) {
  if (names.length === 0) throw new Error('Name at least one item, e.g. "ozui view button".');

  const config = hasConfig(cwd) ? readConfig(cwd) : undefined;
  const registry = await loadRegistry(source ?? config?.registry, cwd);

  for (const name of names) {
    const item = registry.items.find((entry) => entry.name === name);
    if (!item) throw new Error(`Unknown component "${name}". Run "ozui list".`);

    for (const file of item.files) {
      console.log(`// ozui view: ${file.path}`);
      console.log(rewriteImports(file.content, config?.alias ?? "@"));
    }
  }
}
