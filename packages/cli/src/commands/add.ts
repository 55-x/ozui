import { readConfig } from "../lib/config.js";
import { writeItemFile } from "../lib/files.js";
import { installDependencies, readPackageJson } from "../lib/packages.js";
import { loadRegistry, resolveItems } from "../lib/registry.js";

interface AddOptions {
  registry?: string;
  overwrite?: boolean;
  install: boolean;
  all?: boolean;
}

export async function add(cwd: string, names: string[], options: AddOptions) {
  if (options.all && names.length > 0) throw new Error('Use "ozui add --all" without item names.');
  if (names.length === 0 && !options.all) throw new Error('Name at least one item, e.g. "ozui add button".');

  const config = readConfig(cwd);
  readPackageJson(cwd); // fail before writing anything

  const registry = await loadRegistry(options.registry ?? config.registry, cwd);
  const requestedNames = options.all ? registry.items.map((item) => item.name) : names;
  const items = resolveItems(registry, requestedNames);

  for (const item of items) {
    // --overwrite applies only to what you asked for, so edits to dependencies survive.
    const overwrite = options.overwrite && names.includes(item.name);
    for (const file of item.files) writeItemFile(cwd, config, file, overwrite);
  }

  installDependencies(
    cwd,
    items.flatMap((item) => item.dependencies ?? []),
    options.install,
  );
}
