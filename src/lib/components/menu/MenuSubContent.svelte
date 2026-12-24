<!--
@component
`MenuSubContent` — 項目・チェックボックス・サブメニューに対応するドロップダウンメニュー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/menu
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-menu--default
-->

<script module lang="ts">
  const BASE_CLASS =
    "min-w-45 max-h-(--available-height) origin-(--transform-origin) overflow-y-auto " +
    "rounded-sm border border-neutral-border-strong bg-neutral-bg-elevated p-1 text-neutral-fg " +
    "transition-[opacity,scale,translate] duration-150 ease-out motion-reduce:transition-none " +
    "data-starting-style:scale-96 data-starting-style:opacity-0 " +
    "data-[side=right]:data-starting-style:-translate-x-1 " +
    "data-[side=left]:data-starting-style:translate-x-1 " +
    "data-ending-style:scale-96 data-ending-style:opacity-0";
</script>

<script lang="ts">
  import { MenuSubContent as UiMenuSubContent } from "@ui-sdk/svelte/menu";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    sideOffset = 4,
    class: className,
    ...rest
  }: Props<typeof UiMenuSubContent> = $props();
</script>

<UiMenuSubContent
  {sideOffset}
  class={cn(BASE_CLASS, className)}
  {...rest}
/>
