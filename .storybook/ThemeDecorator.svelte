<script lang="ts">
  import Check from "@lucide/svelte/icons/check";
  import Copy from "@lucide/svelte/icons/copy";
  import ExternalLink from "@lucide/svelte/icons/external-link";
  import type { Snippet } from "svelte";

  import { buttonVariants } from "#lib/components/button/variants.js";
  import { CodeBlock } from "#lib/components/code-block/index.ts";
  import {
    SegmentedControl,
    SegmentedControlItem,
  } from "#lib/components/segmented-control/index.ts";
  import { Toaster } from "#lib/components/toast/index.ts";
  import { copyToClipboard } from "#lib/internal/clipboard.js";
  import { getStoryDocMeta, UI_SDK_DOCS_BASE } from "./story-meta.js";
  import { getStorySource } from "./story-source.js";

  interface Props {
    theme?: "light" | "dark";
    storyTitle?: string;
    storyName?: string;
    storyArgs?: Record<string, unknown>;
    children?: Snippet;
  }

  let { theme = "light", storyTitle, storyName, storyArgs, children }: Props = $props();

  const meta = $derived(
    getStoryDocMeta(storyTitle, { storyName, args: storyArgs }),
  );
  const storySource = $derived(getStorySource(storyTitle));
  const uiSdkUrl = $derived(
    meta?.uiSdkSlug ? `${UI_SDK_DOCS_BASE}/${meta.uiSdkSlug}` : undefined,
  );

  let codeTab = $state<string | null>("template");
  const activeCode = $derived(
    codeTab === "source" && storySource ? storySource : (meta?.code ?? ""),
  );

  let copiedImport = $state(false);
  let copyTimer: ReturnType<typeof setTimeout> | undefined;

  $effect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = "ja";
      document.documentElement.classList.toggle("dark", theme === "dark");
    }
  });

  $effect(() => {
    return () => {
      if (copyTimer !== undefined) clearTimeout(copyTimer);
    };
  });

  async function copyImport() {
    if (!meta) return;
    const ok = await copyToClipboard(meta.importPath);
    copiedImport = ok;
    if (!ok) return;
    if (copyTimer !== undefined) clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      copiedImport = false;
    }, 1800);
  }
</script>

<div class="min-h-screen bg-neutral-bg p-6 text-neutral-fg">
  {#if meta}
    <div class="mx-auto flex max-w-5xl flex-col gap-6">
      <header class="flex flex-col gap-2.5 border-b border-neutral-border pb-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-baseline gap-2">
            <span class="font-mono text-caption text-neutral-fg-muted">
              {meta.category} /
            </span>
            <h1 class="text-subhead font-bold text-neutral-fg">{meta.name}</h1>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onclick={copyImport}
              class={buttonVariants({
                variant: "secondary",
                size: "xs",
                class: "font-mono text-neutral-fg-muted hover:text-neutral-fg",
              })}
              title="import 文をコピー"
            >
              {#if copiedImport}
                <Check aria-hidden="true" class="size-3.5 text-success-fg" />
                <span class="text-success-fg">コピー済み</span>
              {:else}
                <Copy aria-hidden="true" class="size-3.5" />
                <span>import をコピー</span>
              {/if}
            </button>

            {#if uiSdkUrl}
              <a
                href={uiSdkUrl}
                target="_blank"
                rel="noopener noreferrer"
                class={buttonVariants({
                  variant: "secondary",
                  size: "xs",
                  class: "text-primary-fg hover:border-primary-border hover:bg-primary-bg",
                })}
              >
                <span>UI SDK Docs</span>
                <ExternalLink aria-hidden="true" class="size-3.5" />
              </a>
            {/if}
          </div>
        </div>

        <p class="text-ui text-neutral-fg-muted">{meta.summary}</p>
      </header>

      <section aria-label="プレビュー">
        {@render children?.()}
      </section>

      <section
        aria-label="コード例"
        class="flex flex-col gap-2 border-t border-neutral-border pt-4"
      >
        <div class="flex items-center justify-between gap-2">
          <h2 class="text-caption font-bold text-neutral-fg-muted">
            {codeTab === "source" ? "このストーリーのコード" : "最小テンプレート"}
          </h2>

          {#if storySource}
            <SegmentedControl aria-label="コード表示切替" bind:value={codeTab}>
              <SegmentedControlItem value="template">最小テンプレート</SegmentedControlItem>
              <SegmentedControlItem value="source">ストーリー全文</SegmentedControlItem>
            </SegmentedControl>
          {/if}
        </div>
        <CodeBlock code={activeCode} lang="svelte" />
      </section>
    </div>
  {:else}
    {@render children?.()}
  {/if}
  <Toaster />
</div>
