<script module lang="ts">
  const BASE_CLASS = "col-start-2 font-mono text-caption text-neutral-fg-muted";
</script>

<script lang="ts">
  import { TimelineTime as UiTimelineTime } from "@ui-sdk/svelte/timeline";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiTimelineTime> = $props();
</script>

<UiTimelineTime class={cn(BASE_CLASS, className)} {...rest} />
