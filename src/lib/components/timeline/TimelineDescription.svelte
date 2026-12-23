<script module lang="ts">
  const BASE_CLASS = "col-start-2 mt-1 text-ui text-neutral-fg-muted";
</script>

<script lang="ts">
  import { TimelineDescription as UiTimelineDescription } from "@ui-sdk/svelte/timeline";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiTimelineDescription> = $props();
</script>

<UiTimelineDescription class={cn(BASE_CLASS, className)} {...rest} />
