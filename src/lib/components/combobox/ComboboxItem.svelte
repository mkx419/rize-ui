<script module lang="ts">
  const BASE_CLASS = "flex min-h-9 cursor-pointer select-none items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-ui text-neutral-fg outline-none transition-colors data-highlighted:bg-neutral-bg-subtle data-selected:bg-primary-bg data-selected:font-bold data-selected:text-primary-fg data-disabled:pointer-events-none data-disabled:text-neutral-fg-disabled data-disabled:opacity-60";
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
