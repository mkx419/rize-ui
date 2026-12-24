<!--
@component
`MenuSubTrigger` — 項目・チェックボックス・サブメニューに対応するドロップダウンメニュー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/menu
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-menu--default
-->

<script module lang="ts">
  const BASE_CLASS = "flex min-h-9 w-full cursor-pointer select-none items-center justify-between gap-3 rounded-xs border border-transparent px-2.5 py-1.5 text-ui text-neutral-fg outline-none transition-colors data-highlighted:bg-neutral-bg-subtle data-open:bg-neutral-bg-subtle data-disabled:pointer-events-none data-disabled:border-dashed data-disabled:border-neutral-fg-disabled data-disabled:bg-neutral-bg-subtle data-disabled:[background-image:var(--pattern-hatch-soft)] data-disabled:font-normal data-disabled:text-neutral-fg-disabled";
</script>

<script lang="ts">
  import ChevronRight from "@lucide/svelte/icons/chevron-right";
  import { MenuSubTrigger as UiMenuSubTrigger } from "@ui-sdk/svelte/menu";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiMenuSubTrigger> = $props();
</script>

<UiMenuSubTrigger class={cn(BASE_CLASS, className)} {...rest}>
  {#snippet children(state)}
    <span class="min-w-0 flex-1">{@render userChildren?.(state)}</span>
    <ChevronRight
      aria-hidden="true"
      class="size-3.5 shrink-0 text-neutral-fg-muted rtl:rotate-180"
    />
  {/snippet}
</UiMenuSubTrigger>
