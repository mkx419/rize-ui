<!--
@component
`SliderIndicator` — 単一値・範囲選択・キーボード操作に対応するスライダー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/slider
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-slider--single
-->

<script module lang="ts">
  const BASE_CLASS = "absolute h-full rounded-xs bg-primary-solid data-[orientation=vertical]:h-auto data-[orientation=vertical]:w-full in-data-disabled:bg-neutral-fg-disabled";
</script>

<script lang="ts">
  import { SliderIndicator as UiSliderIndicator } from "@ui-sdk/svelte/slider";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiSliderIndicator> = $props();
</script>

<UiSliderIndicator class={cn(BASE_CLASS, className)} {...rest} />
