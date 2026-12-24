<!--
@component
`ComboboxItem` — 検索フィルタ付きで単一・複数選択を行えるコンボボックス。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/combobox
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-combobox--single
-->

<script module lang="ts">
  import { SELECTABLE_ITEM } from "#lib/internal/styles.js";

  const BASE_CLASS = SELECTABLE_ITEM;
</script>

<script lang="ts">
  import Check from "@lucide/svelte/icons/check";
  import {
    ComboboxItem as UiComboboxItem,
    ComboboxItemIndicator as UiComboboxItemIndicator,
  } from "@ui-sdk/svelte/combobox";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiComboboxItem> = $props();
</script>

<UiComboboxItem class={cn(BASE_CLASS, className)} {...rest}>
  {#snippet children(state)}
    <span class="min-w-0 flex-1 truncate">{@render userChildren?.(state)}</span>
    <UiComboboxItemIndicator
      class="inline-flex shrink-0 items-center text-primary-fg transition-[opacity,scale] duration-150 data-starting-style:scale-50 data-starting-style:opacity-0 motion-reduce:transition-none"
    >
      <Check aria-hidden="true" class="size-4" />
    </UiComboboxItemIndicator>
  {/snippet}
</UiComboboxItem>
