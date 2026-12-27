import { lazy, Suspense, useMemo, useState } from "react";

type DemoModule = { default: () => React.JSX.Element };
const modules = import.meta.glob<DemoModule>("./demos/*.tsx");

export function App() {
  const demos = useMemo(
    () => Object.entries(modules).map(([path, module]) => ({
      name: path.split("/").at(-1)!.replace(/\.tsx$/, ""),
      Demo: lazy(module),
    })),
    [],
  );
  const [active, setActive] = useState(demos[0]?.name ?? "");
  const [dark, setDark] = useState(false);
  const [rtl, setRtl] = useState(false);
  const selected = demos.find((demo) => demo.name === active) ?? demos[0];

  function toggleTheme() {
    document.documentElement.classList.toggle("dark", !dark);
    setDark(!dark);
  }

  return (
    <div dir={rtl ? "rtl" : "ltr"} className="min-h-screen bg-background text-foreground md:grid md:grid-cols-[14rem_1fr]">
      <aside className="border-e bg-muted/40 p-4 md:min-h-screen">
        <h1 className="text-lg font-semibold"><a href="#">ozui playground</a></h1>
        <nav aria-label="Component demos" className="mt-6 flex gap-2 overflow-x-auto md:flex-col">
          {demos.map(({ name }) => (
            <button
              key={name}
              type="button"
              aria-current={name === active ? "page" : undefined}
              onClick={() => setActive(name)}
              className={`rounded-md px-3 py-2 text-start text-sm capitalize ${name === active ? "bg-accent text-accent-foreground" : "hover:bg-accent/60"}`}
            >
              {name}
            </button>
          ))}
        </nav>
      </aside>
      <main className="mx-auto w-full max-w-4xl px-5 py-8 md:px-10">
        <header className="mb-8 flex items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold capitalize">{selected?.name ?? "Demos"}</h2>
          <div className="flex gap-2">
            <button type="button" aria-pressed={rtl} onClick={() => setRtl(!rtl)} className="rounded-md border px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-ring">
              {rtl ? "LTR mode" : "RTL mode"}
            </button>
            <button type="button" aria-pressed={dark} onClick={toggleTheme} className="rounded-md border px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-ring">
              {dark ? "Light mode" : "Dark mode"}
            </button>
          </div>
        </header>
        {selected ? <Suspense fallback={<p role="status">Loading demo…</p>}><selected.Demo /></Suspense> : <p>No demos found.</p>}
      </main>
    </div>
  );
}
