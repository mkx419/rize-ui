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
