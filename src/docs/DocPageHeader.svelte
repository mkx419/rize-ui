<script lang="ts">
  import Check from "@lucide/svelte/icons/check";
  import Copy from "@lucide/svelte/icons/copy";
  import ExternalLink from "@lucide/svelte/icons/external-link";

  import { Button } from "#lib/components/button/index.ts";
  import { buttonVariants } from "#lib/components/button/variants.js";
  import { copyToClipboard } from "#lib/internal/clipboard.js";

  interface Props {
    category: string;
    title: string;
    description: string;
    importCode?: string;
    uiSdkSlug?: string;
  }

  let { category, title, description, importCode, uiSdkSlug }: Props = $props();

  let copied = $state(false);
  let timer: ReturnType<typeof setTimeout> | undefined;

  const uiSdkUrl = $derived(
    uiSdkSlug ? `https://ui-sdk.dev/docs/svelte/components/${uiSdkSlug}` : undefined,
  );

  $effect(() => {
    return () => {
      if (timer !== undefined) clearTimeout(timer);
    };
  });

  async function handleCopy() {
    if (!importCode) return;
    const ok = await copyToClipboard(importCode);
    copied = ok;
    if (!ok) return;
    if (timer !== undefined) clearTimeout(timer);
    timer = setTimeout(() => {
      copied = false;
    }, 1800);
  }
</script>

<header class="flex flex-col gap-3 border-b border-neutral-border pb-6">
  <span class="font-mono text-caption text-neutral-fg-muted">{category}</span>
  <div class="flex flex-wrap items-start justify-between gap-3">
    <h1 class="text-display font-bold text-neutral-fg">{title}</h1>
    {#if importCode || uiSdkUrl}
      <div class="flex flex-wrap items-center gap-2 pt-1">
        {#if importCode}
          <Button variant="secondary" size="xs" onclick={handleCopy} class="font-mono">
            {#if copied}
              <Check aria-hidden="true" class="size-3.5 text-success-fg" />
              <span class="text-success-fg">コピー済み</span>
            {:else}
              <Copy aria-hidden="true" class="size-3.5" />
              <span>import をコピー</span>
            {/if}
          </Button>
        {/if}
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
    {/if}
  </div>
  <p class="text-body text-neutral-fg-muted">{description}</p>
</header>
