<script module lang="ts">
  const BASE_CLASS = "h-full rounded-full bg-primary-solid transition-[width] duration-200 motion-reduce:transition-none data-complete:bg-success-solid";
</script>

<script lang="ts">
  import { ProgressIndicator as UiProgressIndicator } from "@ui-sdk/svelte/progress";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiProgressIndicator> = $props();
</script>

<UiProgressIndicator class={cn(BASE_CLASS, className)} {...rest} />
