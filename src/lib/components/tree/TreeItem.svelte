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
