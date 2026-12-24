<!--
@component
`CodeBlock` — Shiki ハイライト・行番号・コピー機能を備えたコードブロック。

- Storybook: https://mkx419.github.io/rize-ui/?path=/story/data-display-codeblock--with-header
-->

<script module lang="ts">
  const BASE_CLASS =
    "relative overflow-hidden rounded-sm border border-neutral-border bg-neutral-bg-subtle/40 text-neutral-fg";
  const HEADER_CLASS =
    "flex items-center justify-between gap-2 border-b border-neutral-border bg-neutral-bg-subtle/70 px-4 py-2";
  const COPY_BTN_CLASS =
    "inline-flex h-7 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xs border border-neutral-border bg-neutral-bg px-2.5 text-caption font-medium text-neutral-fg-muted transition-colors hover:border-neutral-border-strong hover:bg-neutral-bg-subtle hover:text-neutral-fg";
</script>

<script lang="ts">
  import Check from "@lucide/svelte/icons/check";
  import Copy from "@lucide/svelte/icons/copy";
  import type { HTMLAttributes } from "svelte/elements";

  import { cn } from "#lib/utils.js";
  import {
    DEFAULT_CODE_THEMES,
    getCachedHighlight,
    highlightCode,
    type CodeBlockThemes,
  } from "./highlight.js";

  interface Props extends HTMLAttributes<HTMLDivElement> {
    code: string;
    lang?: string;
    title?: string;
    showLang?: boolean;
    showLineNumbers?: boolean;
    copyable?: boolean;
    copyLabel?: string;
    copiedLabel?: string;
    themes?: CodeBlockThemes;
    onCopy?: (code: string) => void;
  }

  let {
    code,
    lang = "text",
    title,
    showLang = false,
    showLineNumbers = false,
    copyable = true,
    copyLabel = "コピー",
    copiedLabel = "コピー済み",
    themes = DEFAULT_CODE_THEMES,
    onCopy,
    class: className,
    ...rest
  }: Props = $props();

  let asyncHighlight = $state<{ key: string; html: string } | null>(null);
  let copied = $state(false);
  let copyTimer: ReturnType<typeof setTimeout> | undefined;

  const trimmedCode = $derived(code.replace(/^\n+|\n+$/g, ""));
  const isSingleLine = $derived(!trimmedCode.includes("\n"));
  const hasHeader = $derived(Boolean(title) || showLang);
  const highlightKey = $derived(`${themes.light}:${themes.dark}:${lang}\0${trimmedCode}`);
  const highlightedHtml = $derived(
    getCachedHighlight(trimmedCode, lang, themes) ??
      (asyncHighlight?.key === highlightKey ? asyncHighlight.html : null),
  );

  $effect(() => {
    const key = highlightKey;
    const currentCode = trimmedCode;
    const currentLang = lang;
    const currentThemes = themes;
    if (getCachedHighlight(currentCode, currentLang, currentThemes) !== null) {
      return;
    }

    let cancelled = false;

    void highlightCode(currentCode, currentLang, currentThemes)
      .then((html) => {
        if (!cancelled) asyncHighlight = { key, html };
      })
      .catch(() => {
        if (!cancelled && asyncHighlight?.key === key) asyncHighlight = null;
      });

    return () => {
      cancelled = true;
    };
  });

  $effect(() => {
    return () => {
      if (copyTimer !== undefined) clearTimeout(copyTimer);
    };
  });

  async function handleCopy() {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(trimmedCode);
      } else if (typeof document !== "undefined") {
        const area = document.createElement("textarea");
        area.value = trimmedCode;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.append(area);
        area.select();
        document.execCommand("copy");
        area.remove();
      }
      copied = true;
      onCopy?.(trimmedCode);
      if (copyTimer !== undefined) clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copied = false;
      }, 2000);
    } catch {
      copied = false;
    }
  }
</script>

<div data-slot="code-block" class={cn(BASE_CLASS, className)} {...rest}>
  {#if hasHeader}
    <div data-slot="code-block-header" class={HEADER_CLASS}>
      <div class="flex min-w-0 items-center gap-2">
        {#if title}
          <span class="truncate font-mono text-caption font-medium text-neutral-fg">
            {title}
          </span>
        {/if}
        {#if showLang && lang !== "text"}
          <span
            class="rounded-xs bg-neutral-bg-subtle px-1.5 py-0.5 font-mono text-caption text-neutral-fg-muted"
          >
            {lang}
          </span>
        {/if}
      </div>
      {#if copyable}
        <button
          type="button"
          data-slot="code-block-copy"
          data-copied={copied ? "" : undefined}
          aria-label={copied ? copiedLabel : `${copyLabel}: ${title ?? lang}`}
          class={COPY_BTN_CLASS}
          onclick={handleCopy}
        >
          {#if copied}
            <Check aria-hidden="true" class="size-3.5 text-success-fg" />
            <span class="text-success-fg">{copiedLabel}</span>
          {:else}
            <Copy aria-hidden="true" class="size-3.5" />
            <span>{copyLabel}</span>
          {/if}
        </button>
      {/if}
    </div>
  {:else if copyable}
    <button
      type="button"
      data-slot="code-block-copy"
      data-copied={copied ? "" : undefined}
      aria-label={copied ? copiedLabel : `${copyLabel}: ${lang}`}
      class={cn(
        COPY_BTN_CLASS,
        "absolute end-2.5 z-10 bg-neutral-bg/90 backdrop-blur-xs",
        isSingleLine ? "top-1/2 -translate-y-1/2" : "top-2.5",
      )}
      onclick={handleCopy}
    >
      {#if copied}
        <Check aria-hidden="true" class="size-3.5 text-success-fg" />
        <span class="text-success-fg">{copiedLabel}</span>
      {:else}
        <Copy aria-hidden="true" class="size-3.5" />
        <span>{copyLabel}</span>
      {/if}
    </button>
  {/if}

  <div
    class="body"
    data-slot="code-block-body"
    data-line-numbers={showLineNumbers ? "" : undefined}
    data-floating-copy={!hasHeader && copyable ? "" : undefined}
  >
    {#if highlightedHtml}
      <!-- eslint-disable-next-line svelte/no-at-html-tags -->
      {@html highlightedHtml}
    {:else}
      <pre class="shiki"><code>{trimmedCode}</code></pre>
    {/if}
  </div>

  <span class="sr-only" aria-live="polite">
    {copied ? copiedLabel : ""}
  </span>
</div>

<style>
  @layer components {
    .body :global(.shiki) {
      margin: 0;
      overflow-x: auto;
      background-color: transparent !important;
      padding: 1rem;
      font-family: var(--font-mono);
      font-size: var(--text-ui);
      line-height: 1.65;
      tab-size: 2;
    }

    .body[data-floating-copy] :global(.shiki) {
      padding-inline-end: 6.25rem;
    }

    .body :global(.shiki),
    .body :global(.shiki span) {
      color: var(--shiki-light, var(--neutral-fg));
    }

    :global(.dark) .body :global(.shiki),
    :global(.dark) .body :global(.shiki span) {
      color: var(--shiki-dark, var(--neutral-fg));
    }

    .body :global(.shiki code) {
      display: block;
      min-width: max-content;
      font-family: inherit;
    }

    .body[data-line-numbers] :global(.shiki code) {
      counter-reset: rize-code-line;
    }

    .body[data-line-numbers] :global(.shiki .line::before) {
      counter-increment: rize-code-line;
      content: counter(rize-code-line);
      display: inline-block;
      width: 2rem;
      margin-inline-end: 1rem;
      text-align: end;
      color: var(--neutral-fg-disabled);
      font-variant-numeric: tabular-nums;
      user-select: none;
    }
  }
</style>
