<script module lang="ts">
  const BASE_CLASS = "flex flex-col";
</script>

<script lang="ts">
  import { Timeline as UiTimeline } from "@ui-sdk/svelte/timeline";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiTimeline> = $props();
</script>

<UiTimeline class={cn(BASE_CLASS, className)} {...rest} />
