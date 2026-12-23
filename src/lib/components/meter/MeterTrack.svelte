<script module lang="ts">
  const BASE_CLASS = "relative h-2 w-full overflow-hidden rounded-full bg-neutral-bg-subtle-hover";
</script>

<script lang="ts">
  import { MeterTrack as UiMeterTrack } from "@ui-sdk/svelte/meter";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiMeterTrack> = $props();
</script>

<UiMeterTrack class={cn(BASE_CLASS, className)} {...rest} />
