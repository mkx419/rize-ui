<!--
@component
`ColorPicker` — スペクトル領域・スライダー・テキスト入力を備えたカラーピッカー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/color-picker
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-colorpicker--default
-->

<script module lang="ts">
  const BASE_CLASS = "flex w-64 flex-col gap-3 rounded-sm border border-neutral-border bg-neutral-bg-elevated p-3 text-neutral-fg data-disabled:border-dashed data-disabled:border-neutral-fg-disabled data-disabled:bg-neutral-bg-subtle data-disabled:[background-image:var(--pattern-hatch-soft)]";
</script>

<script lang="ts">
  import { ColorPicker as UiColorPicker } from "@ui-sdk/svelte/color-picker";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    value = $bindable(),
    class: className,
    ...rest
  }: Props<typeof UiColorPicker> = $props();
</script>

<UiColorPicker bind:value class={cn(BASE_CLASS, className)} {...rest} />
