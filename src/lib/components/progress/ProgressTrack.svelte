<script module lang="ts">
  const BASE_CLASS = "relative h-2 w-full overflow-hidden rounded-full bg-neutral-bg-subtle-hover";
</script>

<script lang="ts">
  import { ProgressTrack as UiProgressTrack } from "@ui-sdk/svelte/progress";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiProgressTrack> = $props();
</script>

<UiProgressTrack class={cn(BASE_CLASS, className)} {...rest} />
