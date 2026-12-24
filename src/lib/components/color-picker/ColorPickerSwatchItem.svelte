<!--
@component
`ColorPickerSwatchItem` — スペクトル領域・スライダー・テキスト入力を備えたカラーピッカー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/color-picker
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-colorpicker--default
-->

<script module lang="ts">
  const BASE_CLASS =
    "size-6 cursor-pointer rounded-xs border border-neutral-border-strong transition-transform motion-reduce:transition-none " +
    "hover:scale-110 " +
    "data-selected:ring-2 data-selected:ring-primary-solid data-selected:ring-offset-1";
</script>

<script lang="ts">
  import { ColorPickerSwatchItem as UiColorPickerSwatchItem } from "@ui-sdk/svelte/color-picker";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiColorPickerSwatchItem> = $props();
</script>

<UiColorPickerSwatchItem
  style="background: var(--color-picker-color)"
  class={cn(BASE_CLASS, className)}
  {...rest}
/>
