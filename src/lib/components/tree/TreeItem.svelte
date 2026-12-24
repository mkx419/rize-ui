<!--
@component
`TreeItem` — 階層構造をキーボード操作で展開・選択できるツリービュー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/tree
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/data-display-tree--file-explorer
-->

<script module lang="ts">
  const BASE_CLASS = "flex flex-col gap-1 outline-none";
</script>

<script lang="ts">
  import { TreeItem as UiTreeItem } from "@ui-sdk/svelte/tree";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiTreeItem> = $props();
</script>

<UiTreeItem class={cn(BASE_CLASS, className)} {...rest} />
