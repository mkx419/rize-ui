<!--
@component
`TooltipContent` — ホバーとキーボードフォーカスで短いヒントを表示するツールチップ。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/tooltip
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-tooltip--default
-->

<script module lang="ts">
  const BASE_CLASS =
    "max-w-65 origin-(--transform-origin) rounded-xs bg-neutral-fg px-2.5 py-1.5 " +
    "text-caption font-bold text-neutral-bg " +
    "transition-[opacity,scale,translate] duration-150 ease-out motion-reduce:transition-none " +
    "data-starting-style:scale-95 data-starting-style:opacity-0 " +
    "data-[side=top]:data-starting-style:translate-y-1 " +
    "data-[side=bottom]:data-starting-style:-translate-y-1 " +
    "data-[side=left]:data-starting-style:translate-x-1 " +
    "data-[side=right]:data-starting-style:-translate-x-1 " +
    "data-ending-style:scale-95 data-ending-style:opacity-0";
</script>

<script lang="ts">
  import { TooltipContent as UiTooltipContent } from "@ui-sdk/svelte/tooltip";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    sideOffset = 6,
    class: className,
    ...rest
  }: Props<typeof UiTooltipContent> = $props();
</script>

<UiTooltipContent
  {sideOffset}
  class={cn(BASE_CLASS, className)}
  {...rest}
/>
