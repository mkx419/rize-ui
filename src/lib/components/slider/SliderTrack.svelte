<!--
@component
`SliderTrack` — 単一値・範囲選択・キーボード操作に対応するスライダー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/slider
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-slider--single
-->

<script module lang="ts">
  const BASE_CLASS = "relative h-2 w-full rounded-xs border border-neutral-border bg-neutral-bg-subtle-hover data-[orientation=vertical]:h-full data-[orientation=vertical]:w-2 in-data-disabled:border-dashed in-data-disabled:border-neutral-fg-disabled in-data-disabled:bg-neutral-bg-subtle in-data-disabled:[background-image:var(--pattern-hatch-soft)]";
</script>

<script lang="ts">
  import { SliderTrack as UiSliderTrack } from "@ui-sdk/svelte/slider";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiSliderTrack> = $props();
</script>

<UiSliderTrack class={cn(BASE_CLASS, className)} {...rest} />
