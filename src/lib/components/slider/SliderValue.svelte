<!--
@component
`SliderValue` — 単一値・範囲選択・キーボード操作に対応するスライダー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/slider
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-slider--single
-->

<script module lang="ts">
  const BASE_CLASS = "font-mono text-ui font-bold text-neutral-fg";
</script>

<script lang="ts">
  import { SliderValue as UiSliderValue } from "@ui-sdk/svelte/slider";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiSliderValue> = $props();
</script>

<UiSliderValue class={cn(BASE_CLASS, className)} {...rest} />
