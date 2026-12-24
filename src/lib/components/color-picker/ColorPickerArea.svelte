<!--
@component
`ColorPickerArea` — スペクトル領域・スライダー・テキスト入力を備えたカラーピッカー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/color-picker
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-colorpicker--default
-->

<script module lang="ts">
  import { COLOR_PICKER_THUMB } from "./styles.js";

  const BASE_CLASS = "relative h-40 w-full cursor-crosshair touch-none rounded-xs border border-neutral-border";
  const THUMB_CLASS = `translate-y-1/2 ${COLOR_PICKER_THUMB}`;
</script>

<script lang="ts">
  import {
    ColorPickerArea as UiColorPickerArea,
    ColorPickerAreaThumb as UiColorPickerAreaThumb,
  } from "@ui-sdk/svelte/color-picker";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiColorPickerArea> = $props();
</script>

<UiColorPickerArea
  style="background: var(--color-area-background)"
  class={cn(BASE_CLASS, className)}
  {...rest}
>
  {#snippet children(state)}
    {#if userChildren}
      {@render userChildren(state)}
    {:else}
      <UiColorPickerAreaThumb
        style="background: var(--color-picker-color)"
        class={THUMB_CLASS}
      />
    {/if}
  {/snippet}
</UiColorPickerArea>

<style>
  @layer components {
    :global([data-slot="color-picker-area-thumb"]) {
      position: absolute;
      left: calc(var(--area-x, 0) * 100%);
      bottom: calc(var(--area-y, 0) * 100%);
    }
  }
</style>
