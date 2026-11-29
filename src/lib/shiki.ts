import rehypeShikiFromHighlighter from "@shikijs/rehype/core";
import { createHighlighterCoreSync } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";

import java from "shiki/langs/java.mjs";
import theme from "shiki/themes/catppuccin-mocha.mjs";

import type { Plugin } from "svelte-exmarkdown";

// Create ONE highlighter for the entire application
const highlighter = createHighlighterCoreSync({
  themes: [theme],
  langs: [java],
  engine: createJavaScriptRegexEngine(),
});

// Reuse the same plugin configuration
export const shikiPlugin = {
  rehypePlugin: [
    rehypeShikiFromHighlighter,
    highlighter,
    { theme: "catppuccin-mocha" },
  ],
} satisfies Plugin;
