"use client";
import { useEffect, useState } from "react";
import { createHighlighterCore } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import bash from "shiki/dist/langs/bash.mjs";
import json from "shiki/dist/langs/json.mjs";
import shell from "shiki/dist/langs/shell.mjs";
import typescript from "shiki/dist/langs/typescript.mjs";
import githubDark from "shiki/dist/themes/github-dark.mjs";
import { Button } from "@/components/ui/button";
let highlighter: ReturnType<typeof createHighlighterCore> | undefined;
function getHighlighter() { highlighter ??= createHighlighterCore({ langs: [bash, json, shell, typescript], langAlias: { tsx: "typescript" }, themes: [githubDark], engine: createJavaScriptRegexEngine() }); return highlighter; }
export function CodeBlock({ code, language = "tsx" }: { code: string; language?: string }) { const [html, setHtml] = useState(""); useEffect(() => { let live = true; void getHighlighter().then(instance => instance.codeToHtml(code, { lang: language, theme: "github-dark" })).then(value => { if (live) setHtml(value); }).catch(() => setHtml("")); return () => { live = false; }; }, [code, language]); return <div className="overflow-hidden rounded-md border"><div className="flex items-center justify-between border-b px-3 py-2 text-xs"><span>{language}</span><Button size="sm" variant="ghost" onClick={() => void navigator.clipboard?.writeText(code)}>Copy</Button></div>{html ? <div className="overflow-auto text-sm [&_pre]:p-4" dangerouslySetInnerHTML={{ __html: html }} /> : <pre className="overflow-auto p-4 text-sm"><code>{code}</code></pre>}</div>; }
