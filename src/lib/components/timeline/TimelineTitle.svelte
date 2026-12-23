<script module lang="ts">
  const BASE_CLASS = "col-start-2 text-ui font-bold text-neutral-fg";
</script>

<script lang="ts">
  import { TimelineTitle as UiTimelineTitle } from "@ui-sdk/svelte/timeline";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiTimelineTitle> = $props();
</script>

<UiTimelineTitle class={cn(BASE_CLASS, className)} {...rest} />
