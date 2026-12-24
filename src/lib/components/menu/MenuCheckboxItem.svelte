<!--
@component
`MenuCheckboxItem` — 項目・チェックボックス・サブメニューに対応するドロップダウンメニュー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/menu
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-menu--default
-->

<script module lang="ts">
  const BASE_CLASS = "flex min-h-9 w-full cursor-pointer select-none items-center gap-2 rounded-xs border border-transparent px-2.5 py-1.5 text-ui text-neutral-fg outline-none transition-colors data-highlighted:bg-neutral-bg-subtle data-disabled:pointer-events-none data-disabled:border-dashed data-disabled:border-neutral-fg-disabled data-disabled:bg-neutral-bg-subtle data-disabled:[background-image:var(--pattern-hatch-soft)] data-disabled:font-normal data-disabled:text-neutral-fg-disabled";
</script>

<script lang="ts">
  import Check from "@lucide/svelte/icons/check";
  import {
    MenuCheckboxItem as UiMenuCheckboxItem,
    MenuItemIndicator as UiMenuItemIndicator,
  } from "@ui-sdk/svelte/menu";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    checked = $bindable(),
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiMenuCheckboxItem> = $props();
</script>

<UiMenuCheckboxItem
  bind:checked
  class={cn(BASE_CLASS, className)}
  {...rest}
>
  {#snippet children(state)}
    <UiMenuItemIndicator
      keepMounted
      class="inline-flex size-4 shrink-0 items-center justify-center text-primary-fg transition-[opacity,scale] duration-150 data-unchecked:scale-50 data-unchecked:opacity-0 motion-reduce:transition-none"
    >
      <Check aria-hidden="true" class="size-3.5" />
    </UiMenuItemIndicator>
    <span class="min-w-0 flex-1">{@render userChildren?.(state)}</span>
  {/snippet}
</UiMenuCheckboxItem>
