<!--
@component
`ListboxItem` — インライン表示のままキーボードで単一・複数選択できるリストボックス。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/listbox
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-listbox--single
-->

<script module lang="ts">
  import { SELECTABLE_ITEM } from "#lib/internal/styles.js";

  const BASE_CLASS = SELECTABLE_ITEM;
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
