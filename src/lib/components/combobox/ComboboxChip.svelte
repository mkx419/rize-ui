<!--
@component
`ComboboxChip` — 検索フィルタ付きで単一・複数選択を行えるコンボボックス。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/combobox
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-combobox--single
-->

<script module lang="ts">
  const BASE_CLASS = "inline-flex items-center gap-1 rounded-xs border border-primary-border/30 bg-primary-bg px-2.5 py-0.5 text-caption font-bold text-primary-fg";
</script>

<script lang="ts">
  import X from "@lucide/svelte/icons/x";
  import {
    ComboboxChip as UiComboboxChip,
    ComboboxChipRemove as UiComboboxChipRemove,
  } from "@ui-sdk/svelte/combobox";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiComboboxChip> = $props();
</script>

<UiComboboxChip class={cn(BASE_CLASS, className)} {...rest}>
  {#snippet children(state)}
    <span>{@render userChildren?.(state)}</span>
    <UiComboboxChipRemove
      aria-label="削除"
      class="inline-flex size-4 cursor-pointer items-center justify-center rounded-xs hover:bg-primary-bg-hover"
    >
      <X aria-hidden="true" class="size-3" />
    </UiComboboxChipRemove>
  {/snippet}
</UiComboboxChip>
