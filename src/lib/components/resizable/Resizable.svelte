<!--
@component
`Resizable` — ポインター・キーボード双方で領域比率を変更できるリサイズパネル。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/resizable
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/layout-resizable--horizontal
-->

<script module lang="ts">
  const BASE_CLASS = "flex size-full overflow-hidden rounded-sm border border-neutral-border data-[orientation=vertical]:flex-col";
</script>

<script lang="ts">
  import { Resizable as UiResizable } from "@ui-sdk/svelte/resizable";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    layout = $bindable(),
    class: className,
    ...rest
  }: Props<typeof UiResizable> = $props();
</script>

<UiResizable bind:layout class={cn(BASE_CLASS, className)} {...rest} />
