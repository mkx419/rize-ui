<!--
@component
`SliderControl` — 単一値・範囲選択・キーボード操作に対応するスライダー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/slider
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-slider--single
-->

<script module lang="ts">
  const BASE_CLASS =
    "flex w-full touch-none items-center py-2 cursor-pointer " +
    "data-[orientation=vertical]:h-full data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col " +
    "data-[orientation=vertical]:px-2 data-[orientation=vertical]:py-0 " +
    "data-disabled:cursor-not-allowed";
</script>

<script lang="ts">
  import { SliderControl as UiSliderControl } from "@ui-sdk/svelte/slider";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiSliderControl> = $props();
</script>

<UiSliderControl class={cn(BASE_CLASS, className)} {...rest} />
