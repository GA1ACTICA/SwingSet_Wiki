<script lang="ts">
  import Exmarkdown from "svelte-exmarkdown";
  import type { Plugin } from "svelte-exmarkdown";

  import { svelteExpressionsPlugin } from "$lib/markdown/ExpressionHighlightPlugin";
  import { svelteCustomEscapePlugin } from "$lib/markdown/NewLinePlugin";

  import rehypePrism from "rehype-prism-plus";
  import "prism-themes/themes/prism-synthwave84.css";

  const files = import.meta.glob("/src/**/*.md", {
    query: "?raw",
    import: "default",
    eager: true,
  }) as Record<string, string>;

  let { file }: { file: string } = $props();

  function getMarkdown(path: string) {
    path = path.trim();

    if (path.startsWith("$lib/")) {
      path = path.replace("$lib/", "/src/lib/");
    } else if (!path.startsWith("/")) {
      path = `/src/routes/${path}`;
    } else {
      return 'Error: Path started with "/" (Forbidden)';
    }

    // Normalize path separators
    path = path.replace(/\\/g, "/").replace(/\/+/g, "/");

    return files[path];
  }

  // svelte-ignore state_referenced_locally
  const markdown = $derived(getMarkdown(file));

  const plugins: Plugin[] = [
    svelteCustomEscapePlugin,
    svelteExpressionsPlugin,
    {
      rehypePlugin: [
        rehypePrism,
        {
          showLineNumbers: true,
          ignoreMissing: true,
        },
      ],
    },
  ];
</script>

<div class="markdownContainer">
  {#if markdown !== undefined}
    <Exmarkdown md={markdown} {plugins} />
  {:else}
    <p>Markdown file not found: {file}</p>
  {/if}
</div>

<style>
  .markdownContainer :global(.svelte-expression-highlight) {
    color: #c678dd;
    background: rgba(198, 120, 221, 0.12);
    border-radius: 4px;
    padding: 1px 3px;
    font-family: monospace;
    font-weight: bold;
  }

  .markdownContainer :global(p) {
    white-space: pre-wrap;
    tab-size: 4;
  }

  .markdownContainer :global(p) {
    margin-block: 0 1rem;
  }

  .markdownContainer :global(h1) {
    margin-block: 1.5rem 0;
  }

  .markdownContainer :global(h2) {
    margin-block: 1.25rem 0;
  }

  .markdownContainer :global(h3) {
    margin-block: 1rem 0;
  }

  .markdownContainer :global(h4) {
    margin-block: 0.75rem 0;
  }

  .markdownContainer {
    background: var(--background-color);
    border-radius: 1rem;
    padding: 8px;
  }

  .markdownContainer :global(pre) {
    max-height: 50vh;
    width: min-content;
    max-width: 50vw;

    margin-top: 1rem;
    margin-bottom: 1rem;

    border-radius: 1rem;
    overflow: auto;
    padding: 1rem;

    /* Firefox */
    scrollbar-color: #aaa transparent;
  }

  .markdownContainer :global(pre[class*="language-"]) {
    overflow-x: auto;
    font-size: small !important;
  }

  .markdownContainer :global(.code-highlight) {
    float: left;
    min-width: 100%;
  }

  .markdownContainer :global(.code-line) {
    display: block;
    padding-left: 16px;
    padding-right: 16px;
    margin-left: -16px;
    margin-right: -16px;
  }

  .markdownContainer :global(.line-number::before) {
    display: inline-block;
    width: 2rem;
    text-align: right;
    margin-right: 16px;
    margin-left: -8px;
    color: #888;
    content: attr(line);
    user-select: none;
  }
</style>
