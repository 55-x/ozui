"use client";

import { Children, createContext, useContext, useEffect, useState, type ComponentProps, type ReactNode } from "react";
import { CheckIcon, CopyIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const CodeBlockContext = createContext<{ value: string }>({ value: "" });

export function CodeBlock({ children, className, value, code, language = "tsx", ...props }: ComponentProps<"div"> & { value?: string; code?: string; language?: string }) {
  const content = value ?? code ?? "";
  const body = children ?? (code !== undefined ? <>
    <CodeBlockHeader>
      <CodeBlockTitle>{language}</CodeBlockTitle>
      <CodeBlockActions><CodeBlockCopyButton value={content} /></CodeBlockActions>
    </CodeBlockHeader>
    <pre className="max-h-[32rem] overflow-auto p-4 font-mono text-xs leading-6"><code>{content}</code></pre>
  </> : null);
  return <CodeBlockContext.Provider value={{ value: content }}><div data-slot="code-block" className={cn("overflow-hidden rounded-lg border bg-card text-card-foreground", className)} {...props}>{body}</div></CodeBlockContext.Provider>;
}

export function CodeBlockHeader({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="code-block-header" className={cn("flex min-h-11 items-center justify-between gap-3 border-b px-3 py-2", className)} {...props} />;
}

export function CodeBlockTitle({ className, children, ...props }: ComponentProps<"div">) {
  return <div data-slot="code-block-title" className={cn("flex min-w-0 items-center gap-2 truncate text-sm font-medium", className)} {...props}>{children}</div>;
}

export function CodeBlockActions({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="code-block-actions" className={cn("flex shrink-0 items-center gap-1", className)} {...props} />;
}

export function CodeBlockContent({ children, className, wrap = false, lineNumbers = false, ...props }: ComponentProps<"pre"> & { wrap?: boolean; lineNumbers?: boolean }) {
  const lines = Children.toArray(children);
  return <pre data-slot="code-block-content" className={cn("max-h-[32rem] overflow-auto p-4 font-mono text-xs leading-6", wrap ? "whitespace-pre-wrap break-words" : "whitespace-pre", className)} {...props}><code>{lines.map((line, index) => lineNumbers ? <span className="table-row" key={index}><span aria-hidden="true" className="table-cell select-none pr-5 text-right text-muted-foreground/60">{index + 1}</span><span className="table-cell">{line}{index < lines.length - 1 ? "\n" : null}</span></span> : <span className="block" key={index}>{line}{index < lines.length - 1 ? "\n" : null}</span>)}</code></pre>;
}

export function CodeBlockLine({ children, variant = "default", className, ...props }: ComponentProps<"span"> & { variant?: "default" | "highlighted" }) {
  return <span data-slot="code-block-line" data-variant={variant} className={cn(variant === "highlighted" && "bg-primary/10", className)} {...props}>{children}</span>;
}

export function CodeBlockCopyButton({ value, className, ...props }: Omit<ComponentProps<typeof Button>, "children" | "onClick"> & { value?: string }) {
  const context = useContext(CodeBlockContext);
  const text = value ?? context.value;
  const [copied, setCopied] = useCopyState();
  return <Button type="button" variant="ghost" size="icon-xs" aria-label={copied ? "Copied" : "Copy code"} className={className} onClick={() => { void navigator.clipboard?.writeText(text).then(() => setCopied(true)); }} {...props}>{copied ? <CheckIcon /> : <CopyIcon />}</Button>;
}

function useCopyState() {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timeout = window.setTimeout(() => setCopied(false), 1600);
    return () => window.clearTimeout(timeout);
  }, [copied]);
  return [copied, setCopied] as const;
}
