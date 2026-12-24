<!--
@component
`ToggleGroup` — 押下状態を保持するトグルボタンおよびトグルグループ。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/toggle
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/actions-toggle--single
-->

<script module lang="ts">
  const BASE_CLASS = "inline-flex items-center gap-1 rounded-sm border border-neutral-border bg-neutral-bg p-1 data-[orientation=vertical]:flex-col";
</script>

<script lang="ts">
  import { ToggleGroup as UiToggleGroup } from "@ui-sdk/svelte/toggle";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    value = $bindable(),
    class: className,
    ...rest
  }: Props<typeof UiToggleGroup> = $props();
</script>

<UiToggleGroup
  bind:value
  class={cn(BASE_CLASS, className)}
  {...rest}
/>
