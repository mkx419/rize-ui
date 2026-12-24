<!--
@component
`TreeGroup` — 階層構造をキーボード操作で展開・選択できるツリービュー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/tree
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/data-display-tree--file-explorer
-->

<script module lang="ts">
  const BASE_CLASS = "ms-4 flex flex-col gap-1 border-s border-neutral-border ps-2";
</script>

<script lang="ts">
  import { TreeGroup as UiTreeGroup } from "@ui-sdk/svelte/tree";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiTreeGroup> = $props();
</script>

<UiTreeGroup class={cn(BASE_CLASS, className)} {...rest} />

<style>
  @layer components {
    :global([data-slot="tree-group"]) {
      height: var(--tree-group-height);
      overflow: hidden;
      transition:
        height 180ms cubic-bezier(0.22, 1, 0.36, 1),
        opacity 160ms ease;
    }

    :global([data-slot="tree-group"]:is([data-starting-style], [data-ending-style])) {
      height: 0;
      opacity: 0;
    }

    @media (prefers-reduced-motion: reduce) {
      :global([data-slot="tree-group"]) {
        transition: none;
      }
    }
  }
</style>
