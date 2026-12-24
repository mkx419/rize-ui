<!--
@component
`ColorPickerSlider` — スペクトル領域・スライダー・テキスト入力を備えたカラーピッカー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/color-picker
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-colorpicker--default
-->

<script module lang="ts">
  import { COLOR_PICKER_THUMB } from "./styles.js";

  const BASE_CLASS = "relative h-3.5 w-full cursor-pointer touch-none rounded-xs border border-neutral-border";
  const THUMB_CLASS = `top-1/2 -translate-y-1/2 ${COLOR_PICKER_THUMB}`;
</script>

<script lang="ts">
  import {
    ColorPickerSlider as UiColorPickerSlider,
    ColorPickerSliderThumb as UiColorPickerSliderThumb,
  } from "@ui-sdk/svelte/color-picker";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    channel = "hue",
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiColorPickerSlider> = $props();

  const bgStyle = $derived(
    channel === "hue"
      ? "background: var(--color-slider-spectrum, var(--color-slider-background))"
      : "background: var(--color-slider-background)",
  );
</script>

<UiColorPickerSlider
  {channel}
  style={bgStyle}
  class={cn(BASE_CLASS, className)}
  {...rest}
>
  {#snippet children(state)}
    {#if userChildren}
      {@render userChildren(state)}
    {:else}
      <UiColorPickerSliderThumb
        style="background: var(--color-picker-color)"
        class={THUMB_CLASS}
      />
    {/if}
  {/snippet}
</UiColorPickerSlider>

<style>
  @layer components {
    :global([data-slot="color-picker-slider-thumb"]) {
      position: absolute;
      left: var(--color-slider-thumb-position, 0%);
    }
  }
</style>
