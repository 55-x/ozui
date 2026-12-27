import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const scratch = mkdtempSync(join(tmpdir(), "ozui-e2e-"));
const npm = process.platform === "win32" ? "npm.cmd" : "npm";

function run(args, cwd) {
  const result = spawnSync(npm, args, { cwd, stdio: "inherit", shell: process.platform === "win32" });
  if (result.status !== 0) throw new Error(`Command failed: npm ${args.join(" ")}`);
}

function capture(args, cwd) {
  const result = spawnSync(npm, args, { cwd, encoding: "utf8", shell: process.platform === "win32" });
  if (result.status !== 0) throw new Error(`Command failed: npm ${args.join(" ")}\n${result.stderr}`);
  return result.stdout;
}

try {
  run(["pack", "-w", "ozui", "--pack-destination", scratch], process.cwd());
  const tarball = "ozui-0.1.0.tgz";
  const app = join(scratch, "app");
  const write = (path, content) => writeFileSync(join(app, path), content);
  mkdirSync(join(app, "src"), { recursive: true });
  write("package.json", JSON.stringify({
    name: "ozui-registry-smoke",
    private: true,
    type: "module",
    scripts: { build: "vite build", typecheck: "tsc --noEmit" },
    dependencies: { ozui: `file:../${tarball}`, react: "^19.3.0", "react-dom": "^19.3.0" },
    devDependencies: { "@tailwindcss/vite": "^4.3.0", "@types/node": "^26.6.0", "@types/react": "^19.3.0", "@types/react-dom": "^19.3.0", "@vitejs/plugin-react": "^6.4.0", tailwindcss: "^4.3.0", typescript: "^7.1.0", vite: "^8.4.0" },
  }, null, 2));
  write("index.html", "<div id=\"root\"></div><script type=\"module\" src=\"/src/main.tsx\"></script>");
  write("src/main.tsx", "import React from 'react'; import { createRoot } from 'react-dom/client'; import './index.css'; createRoot(document.getElementById('root')!).render(<main>registry smoke</main>);");
  write("src/index.css", "@import 'tailwindcss';");
  write("vite.config.ts", "import { fileURLToPath, URL } from 'node:url'; import tailwindcss from '@tailwindcss/vite'; import react from '@vitejs/plugin-react'; import { defineConfig } from 'vite'; export default defineConfig({plugins:[react(),tailwindcss()],resolve:{alias:{'@':fileURLToPath(new URL('./src',import.meta.url))}}});");
  write("tsconfig.json", JSON.stringify({ compilerOptions: { target: "ES2022", module: "ESNext", moduleResolution: "Bundler", jsx: "react-jsx", strict: true, noEmit: true, skipLibCheck: true, types: ["vite/client", "node"], paths: { "@/*": ["./src/*"] } }, include: ["src", "vite.config.ts"] }, null, 2));
  run(["install"], app);
  run(["exec", "--", "ozui", "init", "--skip-install"], app);
  run(["exec", "--", "ozui", "add", "--all"], app);
  write("extra-registry.json", JSON.stringify({ name: "ozui-path-smoke", items: [
    { name: "ai-message", type: "ai", description: "AI message sample", files: [{ path: "ai/message.tsx", content: "export function AiMessage() { return null; }\n" }] },
    { name: "use-demo", type: "hook", description: "Hook sample", files: [{ path: "hooks/use-demo.ts", content: "export function useDemo() { return true; }\n" }] },
  ] }));
  run(["exec", "--", "ozui", "add", "ai-message", "use-demo", "--registry", "./extra-registry.json", "--skip-install"], app);
  if (!existsSync(join(app, "src/components/ai/message.tsx")) || !existsSync(join(app, "src/hooks/use-demo.ts"))) {
    throw new Error("AI and hook registry files were not installed to their expected paths.");
  }
  const info = JSON.parse(capture(["exec", "--", "ozui", "info"], app));
  if (!info.installed.ai.includes("ai-message") || !info.installed.hooks.includes("use-demo")) {
    throw new Error("ozui info did not report the installed AI and hook items.");
  }
  const listed = capture(["exec", "--", "ozui", "list", "--registry", "./extra-registry.json"], app);
  if (!listed.includes("ai-message") || !listed.includes("use-demo")) {
    throw new Error("ozui list did not show the AI and hook registry items.");
  }
  run(["install"], app);
  run(["run", "typecheck"], app);
  run(["run", "build"], app);

  const nextApp = join(scratch, "next-app");
  mkdirSync(join(nextApp, "src/app"), { recursive: true });
  const writeNext = (path, content) => writeFileSync(join(nextApp, path), content);
  writeNext("package.json", JSON.stringify({
    name: "ozui-next-smoke",
    private: true,
    scripts: { build: "next build" },
    dependencies: { ozui: `file:../${tarball}`, next: "^16.5.3", react: "^19.3.0", "react-dom": "^19.3.0" },
    devDependencies: { "@tailwindcss/postcss": "^4.3.5", "@types/node": "^26.6.0", "@types/react": "^19.3.0", "@types/react-dom": "^19.3.0", tailwindcss: "^4.3.5", typescript: "^7.1.0" },
  }, null, 2));
  writeNext("postcss.config.mjs", "export default { plugins: { '@tailwindcss/postcss': {} } };\n");
  writeNext("tsconfig.json", JSON.stringify({ compilerOptions: { target: "ES2022", lib: ["dom", "dom.iterable", "esnext"], allowJs: true, skipLibCheck: true, strict: true, noEmit: true, esModuleInterop: true, module: "esnext", moduleResolution: "bundler", resolveJsonModule: true, isolatedModules: true, jsx: "preserve", incremental: true, plugins: [{ name: "next" }], paths: { "@/*": ["./src/*"] } }, include: ["next-env.d.ts", ".next/types/**/*.ts", ".next/dev/types/**/*.ts", "**/*.ts", "**/*.tsx"], exclude: ["node_modules"] }, null, 2));
  writeNext("src/app/globals.css", "@import 'tailwindcss';\n");
  writeNext("src/app/layout.tsx", "import './globals.css'; export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang='en'><body>{children}</body></html>; }\n");
  writeNext("src/app/page.tsx", "import { Button } from '@/components/ui/button'; export default function Page() { return <main className='p-8'><Button>Fresh Next.js install</Button></main>; }\n");
  run(["install"], nextApp);
  run(["exec", "--", "ozui", "init", "--skip-install"], nextApp);
  run(["exec", "--", "ozui", "add", "--all"], nextApp);
  run(["install"], nextApp);
  run(["run", "build"], nextApp);
} finally {
  rmSync(scratch, { recursive: true, force: true });
}
