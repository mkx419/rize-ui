<script lang="ts">
  import Check from "@lucide/svelte/icons/check";
  import Copy from "@lucide/svelte/icons/copy";
  import ExternalLink from "@lucide/svelte/icons/external-link";
  import type { Snippet } from "svelte";

  import { CodeBlock } from "#lib/components/code-block/index.ts";
  import { Toaster } from "#lib/components/toast/index.ts";
  import { getStoryDocMeta, UI_SDK_DOCS_BASE } from "./story-meta.js";

  interface Props {
    theme?: "light" | "dark";
    storyTitle?: string;
    children?: Snippet;
  }

  let { theme = "light", storyTitle, children }: Props = $props();

  const meta = $derived(getStoryDocMeta(storyTitle));
  const uiSdkUrl = $derived(
    meta?.uiSdkSlug ? `${UI_SDK_DOCS_BASE}/${meta.uiSdkSlug}` : undefined,
  );
  const fullTemplate = $derived(
    meta
      ? `<script lang="ts">\n${meta.importPath
          .split("\n")
          .map((line) => `  ${line}`)
          .join("\n")}\n</` + `script>\n\n${meta.template}`
      : "",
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
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(meta.importPath);
      } else if (typeof document !== "undefined") {
        const area = document.createElement("textarea");
        area.value = meta.importPath;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.append(area);
        area.select();
        document.execCommand("copy");
        area.remove();
      }
      copiedImport = true;
      if (copyTimer !== undefined) clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copiedImport = false;
      }, 1800);
    } catch {
      copiedImport = false;
    }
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
              class="inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-xs border border-neutral-border bg-neutral-bg-subtle/60 px-2.5 font-mono text-caption text-neutral-fg-muted transition-colors hover:border-neutral-border-strong hover:text-neutral-fg"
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
                class="inline-flex h-7 items-center gap-1.5 rounded-xs border border-neutral-border bg-neutral-bg px-2.5 text-caption font-medium text-primary-fg transition-colors hover:border-primary-border hover:bg-primary-bg"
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
        aria-label="最小テンプレート"
        class="flex flex-col gap-2 border-t border-neutral-border pt-4"
      >
        <h2 class="text-caption font-bold text-neutral-fg-muted">
          最小テンプレート
        </h2>
        <CodeBlock code={fullTemplate} lang="svelte" />
      </section>
    </div>
  {:else}
    {@render children?.()}
  {/if}
  <Toaster />
</div>
