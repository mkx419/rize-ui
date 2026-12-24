<!--
@component
`SelectItem` — ポップアップリストから値を選ぶアクセシブルなセレクト。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/select
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-select--basic
-->

<script module lang="ts">
  import { SELECTABLE_ITEM } from "#lib/internal/styles.js";

  const BASE_CLASS = SELECTABLE_ITEM;
</script>

<script lang="ts">
  import Check from "@lucide/svelte/icons/check";
  import {
    SelectItem as UiSelectItem,
    SelectItemIndicator as UiSelectItemIndicator,
  } from "@ui-sdk/svelte/select";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiSelectItem> = $props();
</script>

<UiSelectItem class={cn(BASE_CLASS, className)} {...rest}>
  {#snippet children(state)}
    <span class="min-w-0 flex-1 truncate">{@render userChildren?.(state)}</span>
    <UiSelectItemIndicator
      class="inline-flex shrink-0 items-center text-primary-fg transition-[opacity,scale] duration-150 data-starting-style:scale-50 data-starting-style:opacity-0 motion-reduce:transition-none"
    >
      <Check aria-hidden="true" class="size-4" />
    </UiSelectItemIndicator>
  {/snippet}
</UiSelectItem>
