import { useEffect, useMemo, useRef, useState, type ComponentType } from "react";
import { Moon, Search, Sun } from "lucide-react";
import registry from "../../../packages/registry/registry.json";

type DemoModule = { default: ComponentType };
const modules = import.meta.glob<DemoModule>("./demos/*.tsx");
const moduleLoads = new Map<string, Promise<DemoModule>>();

function loadDemo(name: string) {
  const existing = moduleLoads.get(name);
  if (existing) return existing;
  const loader = modules[`./demos/${name}.tsx`];
  if (!loader) return Promise.reject(new Error(`No demo found for ${name}`));
  const pending = loader();
  moduleLoads.set(name, pending);
  return pending;
}

const catalog = registry.items
  .filter((item) => item.type === "ui" || item.type === "ai")
  .map((item) => ({
    ...item,
    load: () => loadDemo(item.name),
  }));

function label(name: string) {
  return name.replaceAll("-", " ");
}

function DemoPreview({ load }: { load: () => Promise<DemoModule> }) {
  const container = useRef<HTMLDivElement>(null);
  const [demo, setDemo] = useState<ComponentType | null>(null);

  useEffect(() => {
    const element = container.current;
    if (!element || !("IntersectionObserver" in window)) {
      void load().then((module) => setDemo(() => module.default));
      return;
    }
    let mounted = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        observer.disconnect();
        void load().then((module) => { if (mounted) setDemo(() => module.default); });
      }
    }, { rootMargin: "240px 0px" });
    observer.observe(element);
    return () => { mounted = false; observer.disconnect(); };
  }, [load]);

  return (
    <div ref={container} data-slot="component-preview" data-loaded={Boolean(demo)} className="min-h-40 rounded-lg border bg-background p-5 sm:p-7">
      {demo ? (() => { const Demo = demo; return <Demo />; })() : <div aria-hidden="true" className="h-28 animate-pulse rounded-md bg-muted/60" />}
    </div>
  );
}

export function App() {
  const [query, setQuery] = useState("");
  const [dark, setDark] = useState(false);
  const [rtl, setRtl] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const items = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return catalog;
    return catalog.filter((item) => `${item.name} ${item.description ?? ""}`.toLowerCase().includes(normalized));
  }, [query]);
  const components = items.filter((item) => item.type === "ui");
  const patterns = items.filter((item) => item.type === "ai");

  function toggleTheme() {
    document.documentElement.classList.toggle("dark", !dark);
    setDark(!dark);
  }

  return (
    <div id="top" dir={rtl ? "rtl" : "ltr"} className="min-h-screen bg-background text-foreground lg:grid lg:grid-cols-[17rem_minmax(0,1fr)]">
      <aside className={`z-20 border-b bg-sidebar text-sidebar-foreground lg:sticky lg:top-0 lg:h-screen lg:max-h-none lg:overflow-y-auto lg:border-b-0 lg:border-e ${mobileNavOpen ? "max-h-[56vh] overflow-y-auto" : ""}`}>
        <div className="p-5 pb-4">
          <a href="#top" className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight">
            <span aria-hidden="true" className="grid size-7 place-items-center rounded-md bg-primary text-xs font-bold text-primary-foreground">oz</span>
            ozui
          </a>
          <p className="mt-1 text-xs text-muted-foreground">Component reference</p>
          <label className="relative mt-5 block">
            <span className="sr-only">Search components</span>
            <Search aria-hidden="true" className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={`Search ${catalog.length} entries`}
              className="h-10 w-full rounded-md border border-input bg-background ps-9 pe-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
            />
          </label>
        </div>

        <button type="button" aria-expanded={mobileNavOpen} onClick={() => setMobileNavOpen(!mobileNavOpen)} className="mx-5 mb-3 rounded-md border px-3 py-2 text-sm lg:hidden">
          {mobileNavOpen ? "Close component list" : `Browse all ${catalog.length} entries`}
        </button>
        <nav aria-label="Component reference" className={`px-3 pb-5 ${mobileNavOpen ? "block" : "hidden"} lg:block`}>
          {components.length > 0 && <CatalogNav title="Components" items={components} onNavigate={() => setMobileNavOpen(false)} />}
          {patterns.length > 0 && <CatalogNav title="AI patterns" items={patterns} onNavigate={() => setMobileNavOpen(false)} />}
          {items.length === 0 && <p className="px-3 py-6 text-sm text-muted-foreground">No entries match “{query}”.</p>}
        </nav>
      </aside>

      <main className="min-w-0">
        <header className="sticky top-0 z-10 flex min-h-14 items-center justify-between gap-4 border-b bg-background/95 px-5 backdrop-blur-sm sm:px-8 lg:px-12">
          <a href="#top" className="text-sm font-medium text-muted-foreground hover:text-foreground">Reference</a>
          <div className="flex items-center gap-2">
            <button type="button" aria-pressed={rtl} onClick={() => setRtl(!rtl)} className="rounded-md px-2.5 py-2 text-xs text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
              {rtl ? "LTR" : "RTL"}
            </button>
            <button type="button" aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} aria-pressed={dark} onClick={toggleTheme} className="grid size-9 place-items-center rounded-md text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
              {dark ? <Sun aria-hidden="true" className="size-4" /> : <Moon aria-hidden="true" className="size-4" />}
            </button>
          </div>
        </header>

        <div className="mx-auto max-w-5xl px-5 pb-24 sm:px-8 lg:px-12">
          <section className="border-b py-12 sm:py-16">
            <p className="text-sm font-medium text-primary">React · TypeScript · Tailwind CSS v4</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">Components, in working order.</h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Browse the complete ozui registry from simple building blocks to AI patterns. Every preview is interactive, and every component is copied into your project as source.</p>
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <a href="#ui-components" className="underline decoration-border underline-offset-4 hover:text-foreground">66 components</a>
              <a href="#ai-patterns" className="underline decoration-border underline-offset-4 hover:text-foreground">21 AI patterns</a>
              <span>Search, then jump to any entry</span>
            </div>
          </section>

          <CatalogSection id="ui-components" title="Components" description="Core controls, navigation, overlays, and composed interface pieces." items={components} />
          <CatalogSection id="ai-patterns" title="AI patterns" description="Composable interaction patterns for assistant interfaces, with plain React props and callbacks." items={patterns} />

          <footer className="border-t py-8 text-sm text-muted-foreground">
            <a href="#top" className="underline decoration-border underline-offset-4 hover:text-foreground">Back to top</a>
          </footer>
        </div>
      </main>
    </div>
  );
}

function CatalogNav({ title, items, onNavigate }: { title: string; items: typeof catalog; onNavigate: () => void }) {
  const sectionId = title === "Components" ? "ui-components" : "ai-patterns";
  return (
    <section className="mb-5">
      <a href={`#${sectionId}`} className="mb-2 block px-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground hover:text-foreground">{title}</a>
      <ul className="space-y-0.5">
        {items.map((item) => <li key={item.name}><a href={`#${item.name}`} onClick={onNavigate} className="block rounded-md px-3 py-1.5 text-sm capitalize text-sidebar-foreground/80 outline-none hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-ring">{label(item.name)}</a></li>)}
      </ul>
    </section>
  );
}

function CatalogSection({ id, title, description, items }: { id: string; title: string; description: string; items: typeof catalog }) {
  return (
    <section id={id} className="scroll-mt-16 pt-12">
      <div className="mb-7 border-b pb-5">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">{description}</p>
      </div>
      {items.map((item) => (
        <article id={item.name} key={item.name} className="scroll-mt-20 border-b py-7 last:border-b-0 sm:py-9">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="text-lg font-semibold capitalize tracking-tight">{label(item.name)}</h3>
            <code className="text-xs text-muted-foreground">{item.type === "ai" ? `components/ai/${item.name.slice(3)}.tsx` : `components/ui/${item.name}.tsx`}</code>
          </div>
          {item.description && <p className="mb-4 max-w-2xl text-sm leading-6 text-muted-foreground">{item.description}</p>}
          <DemoPreview load={item.load} />
        </article>
      ))}
      {items.length === 0 && <p className="border-b py-8 text-sm text-muted-foreground">No entries in this section match your search.</p>}
    </section>
  );
}
