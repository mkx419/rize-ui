<!--
@component
`ColorPickerSwatches` — スペクトル領域・スライダー・テキスト入力を備えたカラーピッカー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/color-picker
- Docs: https://mkx419.github.io/rize-ui/components/color-picker/
-->

<script module lang="ts">
  const BASE_CLASS = "flex flex-wrap items-center gap-1.5";
</script>

<script lang="ts">
  import { ColorPickerSwatches as UiColorPickerSwatches } from "@ui-sdk/svelte/color-picker";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiColorPickerSwatches> = $props();
</script>

<UiColorPickerSwatches class={cn(BASE_CLASS, className)} {...rest} />
