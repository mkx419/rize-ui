<!--
@component
`ColorPickerSwatch` — スペクトル領域・スライダー・テキスト入力を備えたカラーピッカー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/color-picker
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-colorpicker--default
-->

<script module lang="ts">
  const BASE_CLASS = "size-9 shrink-0 rounded-xs border border-neutral-border-strong";
</script>

<script lang="ts">
  import { ColorPickerSwatch as UiColorPickerSwatch } from "@ui-sdk/svelte/color-picker";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiColorPickerSwatch> = $props();
</script>

<UiColorPickerSwatch
  style="background: var(--color-picker-color)"
  class={cn(BASE_CLASS, className)}
  {...rest}
/>
