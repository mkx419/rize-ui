<script module lang="ts">
  const BASE_CLASS = "text-ui font-bold text-neutral-fg";
</script>

<script lang="ts">
  import { ProgressLabel as UiProgressLabel } from "@ui-sdk/svelte/progress";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiProgressLabel> = $props();
</script>

<UiProgressLabel class={cn(BASE_CLASS, className)} {...rest} />
