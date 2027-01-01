"use client";

import { useEffect, useState, type ReactNode } from "react";
import { createHighlighterCore } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import typescript from "shiki/dist/langs/typescript.mjs";
import githubDark from "shiki/dist/themes/github-dark.mjs";
import githubLight from "shiki/dist/themes/github-light.mjs";

let highlighter: ReturnType<typeof createHighlighterCore> | undefined;

function getHighlighter() {
  highlighter ??= createHighlighterCore({
    langs: [typescript],
    langAlias: { ts: "typescript", tsx: "typescript" },
    themes: [githubDark, githubLight],
    engine: createJavaScriptRegexEngine(),
  });
  return highlighter;
}

export function useHighlightedCode(code: string, language: string): ReactNode[] {
  const [lines, setLines] = useState<ReactNode[]>(() => code.split("\n"));
  const [theme, setTheme] = useState<"github-dark" | "github-light">("github-light");

  useEffect(() => {
    const root = document.documentElement;
    const syncTheme = () => setTheme(root.classList.contains("dark") ? "github-dark" : "github-light");
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let active = true;
    void getHighlighter()
      .then((instance) => instance.codeToTokens(code, { lang: language, theme }))
      .then((result) => {
        if (!active) return;
        setLines(result.tokens.map((line, lineIndex) => (
          <span key={lineIndex}>
            {line.map((token, tokenIndex) => (
              <span key={tokenIndex} style={{ color: token.color, fontStyle: token.fontStyle ? "italic" : undefined, fontWeight: token.fontStyle ? 500 : undefined }}>{token.content}</span>
            ))}
          </span>
        )));
      })
      .catch(() => {
        if (active) setLines(code.split("\n"));
      });

    return () => { active = false; };
  }, [code, language, theme]);

  return lines;
}
