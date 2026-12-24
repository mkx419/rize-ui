<!--
@component
`ScrollAreaScrollbar` — カスタムスクロールバーを備えたスクロール領域。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/scroll-area
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/layout-scrollarea--vertical
-->

<script module lang="ts">
  const BASE_CLASS =
    "pointer-events-none absolute flex touch-none select-none p-0.5 opacity-0 transition-opacity duration-150 " +
    "data-[orientation=vertical]:inset-y-0 data-[orientation=vertical]:end-0 data-[orientation=vertical]:w-2.5 " +
    "data-[orientation=horizontal]:inset-x-0 data-[orientation=horizontal]:bottom-0 data-[orientation=horizontal]:h-2.5 data-[orientation=horizontal]:flex-col " +
    "data-visible:pointer-events-auto data-visible:opacity-100";
</script>

<script lang="ts">
  import {
    ScrollAreaScrollbar as UiScrollAreaScrollbar,
    ScrollAreaThumb as UiScrollAreaThumb,
  } from "@ui-sdk/svelte/scroll-area";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiScrollAreaScrollbar> = $props();
</script>

<UiScrollAreaScrollbar class={cn(BASE_CLASS, className)} {...rest}>
  {#snippet children(state)}
    {#if userChildren}
      {@render userChildren(state)}
    {:else}
      <UiScrollAreaThumb
        class="relative flex-1 rounded-full bg-neutral-border-strong/70 transition-colors hover:bg-neutral-border-strong"
      />
    {/if}
  {/snippet}
</UiScrollAreaScrollbar>
