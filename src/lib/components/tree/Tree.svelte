<!--
@component
`Tree` — 階層構造をキーボード操作で展開・選択できるツリービュー。

- Category: Data Display
- UI SDK: https://ui-sdk.dev/docs/svelte/components/tree
- Docs: https://mkx419.github.io/rize-ui/components/tree/
-->

<script module lang="ts">
  const BASE_CLASS = "flex flex-col gap-1 text-ui text-neutral-fg";
</script>

<script lang="ts">
  import { Tree as UiTree } from "@ui-sdk/svelte/tree";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    value = $bindable(),
    expanded = $bindable(),
    class: className,
    ...rest
  }: Props<typeof UiTree> = $props();
</script>

<UiTree bind:value bind:expanded class={cn(BASE_CLASS, className)} {...rest} />
