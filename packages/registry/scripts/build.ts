// Inlines every component's source into one JSON file that the CLI reads.
import { readFileSync, writeFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const out = new URL("../cli/registry.json", root);

interface SourceItem {
  name: string;
  files: string[];
  registryDependencies?: string[];
  [key: string]: unknown;
}

const registry = JSON.parse(readFileSync(new URL("registry.json", root), "utf8")) as {
  name: string;
  items: SourceItem[];
};
const names = new Set(registry.items.map((item) => item.name));

const items = registry.items.map((item) => {
  const deps = item.registryDependencies ?? [];
  for (const dep of deps) {
    if (!names.has(dep)) throw new Error(`${item.name}: unknown registry dependency "${dep}"`);
  }

  const files = item.files.map((path) => {
    const content = readFileSync(new URL(`src/${path}`, root), "utf8");
    // Catch a forgotten registryDependencies entry before users hit a broken import.
    for (const match of content.matchAll(/from "@\/(components\/(?:ui|ai)|lib|hooks)\/([\w-]+)"/g)) {
      const imported = match[1] === "components/ai" ? `ai-${match[2]}` : match[2]!;
      if (match[1] === "hooks" && item.files.includes(`hooks/${match[2]}.ts`)) continue;
      if (!deps.includes(imported)) {
        throw new Error(`${item.name}: imports "${imported}" but does not list it`);
      }
    }
    return { path, content };
  });

  return { ...item, files };
});

writeFileSync(out, JSON.stringify({ name: registry.name, items }, null, 2) + "\n");
console.log(`Built ${items.length} registry items`);
