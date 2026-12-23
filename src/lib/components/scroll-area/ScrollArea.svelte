<script module lang="ts">
  const BASE_CLASS = "relative overflow-hidden";
</script>

<script lang="ts">
  import { ScrollArea as UiScrollArea } from "@ui-sdk/svelte/scroll-area";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiScrollArea> = $props();
</script>

<UiScrollArea class={cn(BASE_CLASS, className)} {...rest} />
