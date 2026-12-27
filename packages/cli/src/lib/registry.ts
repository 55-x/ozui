import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

export interface RegistryItem {
  name: string;
  type: "ui" | "lib" | "style" | "hook" | "ai";
  description?: string;
  dependencies?: string[];
  registryDependencies?: string[];
  files: { path: string; content: string }[];
}

export interface Registry {
  name: string;
  items: RegistryItem[];
}

// A registry can be remote, so never trust its file paths or package names.
const SAFE_PATH = /^(ui|lib|styles|hooks|ai)\/[\w-]+\.(ts|tsx|css)$/;
const SAFE_PACKAGE = /^(@[a-z0-9~][\w.~-]*\/)?[a-z0-9~][\w.~-]*(?:@(?:\*|latest|[~^]?\d+(?:\.(?:\d+|x|\*)){0,2}(?:-[0-9A-Za-z.-]+)?))?$/;

/** Loads a registry from a URL or file, or the one bundled with the CLI. */
export async function loadRegistry(source?: string, cwd = process.cwd()): Promise<Registry> {
  let text: string;

  if (source?.startsWith("https://") || source?.startsWith("http://")) {
    const response = await fetch(source);
    if (!response.ok) throw new Error(`Registry request failed: ${response.status} ${source}`);
    text = await response.text();
  } else {
    const file = source ? resolve(cwd, source) : new URL("../../registry.json", import.meta.url);
    text = await readFile(file, "utf8");
  }

  const registry = JSON.parse(text) as Registry;

  for (const item of registry.items) {
    for (const file of item.files) {
      if (!SAFE_PATH.test(file.path)) throw new Error(`Unsafe file path in registry: ${file.path}`);
    }
    for (const dep of item.dependencies ?? []) {
      if (!SAFE_PACKAGE.test(dep)) throw new Error(`Unsafe package name in registry: ${dep}`);
    }
  }

  return registry;
}

/** Returns the requested items plus everything they depend on, dependencies first. */
export function resolveItems(registry: Registry, names: string[]): RegistryItem[] {
  const byName = new Map(registry.items.map((item) => [item.name, item]));
  const seen = new Set<string>();
  const result: RegistryItem[] = [];

  function visit(name: string) {
    if (seen.has(name)) return;
    seen.add(name);

    const item = byName.get(name);
    if (!item) throw new Error(`Unknown component "${name}". Run "ozui list".`);

    item.registryDependencies?.forEach(visit);
    result.push(item);
  }

  names.forEach(visit);
  return result;
}
