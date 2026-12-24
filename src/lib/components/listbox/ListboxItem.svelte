<!--
@component
`ListboxItem` — インライン表示のままキーボードで単一・複数選択できるリストボックス。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/listbox
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-listbox--single
-->

<script module lang="ts">
  const BASE_CLASS = "flex min-h-9 cursor-pointer select-none items-center justify-between gap-2 rounded-xs border border-transparent px-2.5 py-1.5 text-ui text-neutral-fg outline-none transition-colors data-highlighted:bg-neutral-bg-subtle data-selected:bg-primary-bg data-selected:font-bold data-selected:text-primary-fg data-disabled:pointer-events-none data-disabled:border-dashed data-disabled:border-neutral-fg-disabled data-disabled:bg-neutral-bg-subtle data-disabled:[background-image:var(--pattern-hatch-soft)] data-disabled:font-normal data-disabled:text-neutral-fg-disabled";
</script>

<script lang="ts">
  import Check from "@lucide/svelte/icons/check";
  import {
    ListboxItem as UiListboxItem,
    ListboxItemIndicator as UiListboxItemIndicator,
  } from "@ui-sdk/svelte/listbox";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiListboxItem> = $props();
</script>

<UiListboxItem class={cn(BASE_CLASS, className)} {...rest}>
  {#snippet children(state)}
    <span class="min-w-0 flex-1 truncate">{@render userChildren?.(state)}</span>
    <UiListboxItemIndicator
      class="inline-flex shrink-0 items-center text-primary-fg transition-[opacity,scale] duration-150 data-starting-style:scale-50 data-starting-style:opacity-0 motion-reduce:transition-none"
    >
      <Check aria-hidden="true" class="size-4" />
    </UiListboxItemIndicator>
  {/snippet}
</UiListboxItem>
