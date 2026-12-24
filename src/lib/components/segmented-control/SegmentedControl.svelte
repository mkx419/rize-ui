<!--
@component
`SegmentedControl` — 排他的な少数選択肢を切り替えるセグメントコントロール。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/segmented-control
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/actions-segmentedcontrol--horizontal
-->

<script module lang="ts">
  const BASE_CLASS = "relative isolate inline-flex items-center gap-0.5 rounded-sm border border-neutral-border bg-neutral-bg-subtle p-1 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch data-disabled:border-dashed data-disabled:border-neutral-fg-disabled data-disabled:[background-image:var(--pattern-hatch-soft)]";
</script>

<script lang="ts">
  import {
    SegmentedControl as UiSegmentedControl,
    SegmentedControlIndicator as UiSegmentedControlIndicator,
  } from "@ui-sdk/svelte/segmented-control";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    value = $bindable(),
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiSegmentedControl> = $props();
</script>

<UiSegmentedControl
  bind:value
  class={cn(BASE_CLASS, className)}
  {...rest}
>
  {#snippet children(state)}
    <UiSegmentedControlIndicator
      class="pointer-events-none absolute -z-1 rounded-xs border border-neutral-border bg-neutral-bg-elevated transition-[top,left,width,height] duration-200 motion-reduce:transition-none"
    />
    {@render userChildren?.(state)}
  {/snippet}
</UiSegmentedControl>

<style>
  @layer components {
    :global([data-slot="segmented-control-indicator"]) {
      top: var(--segmented-control-indicator-top);
      left: var(--segmented-control-indicator-left);
      width: var(--segmented-control-indicator-width);
      height: var(--segmented-control-indicator-height);
    }

    :global([data-slot="segmented-control-indicator"]:not([data-visible])) {
      opacity: 0;
    }

    :global([data-slot="segmented-control-indicator"][data-activation-direction="none"]) {
      transition: none;
    }
  }
</style>
