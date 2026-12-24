<!--
@component
`SliderThumb` — 単一値・範囲選択・キーボード操作に対応するスライダー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/slider
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-slider--single
-->

<script module lang="ts">
  const BASE_CLASS =
    "absolute block size-5 rounded-full border-2 border-primary-solid bg-neutral-bg transition-transform " +
    "hover:scale-110 " +
    "data-dragging:scale-110 data-dragging:border-primary-solid-active " +
    "has-[:focus-visible]:outline-[2.5px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-focus-ring " +
    "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-neutral-bg " +
    "data-disabled:pointer-events-none data-disabled:border-dashed data-disabled:border-neutral-fg-disabled data-disabled:bg-neutral-bg-subtle";
</script>

<script lang="ts">
  import { SliderThumb as UiSliderThumb } from "@ui-sdk/svelte/slider";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiSliderThumb> = $props();
</script>

<UiSliderThumb class={cn(BASE_CLASS, className)} {...rest} />

<style>
  @layer components {
    :global([data-slot="slider-thumb"][data-orientation="horizontal"]) {
      top: 50%;
      translate: calc(var(--slider-thumb-sign, -1) * 50%) -50%;
    }

    :global([data-slot="slider-thumb"][data-orientation="vertical"]) {
      left: 50%;
      translate: -50% 50%;
    }
  }
</style>
