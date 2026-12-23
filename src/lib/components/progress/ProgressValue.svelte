<script module lang="ts">
  const BASE_CLASS = "font-mono text-caption font-bold text-neutral-fg-muted";
</script>

<script lang="ts">
  import { ProgressValue as UiProgressValue } from "@ui-sdk/svelte/progress";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiProgressValue> = $props();
</script>

<UiProgressValue class={cn(BASE_CLASS, className)} {...rest} />
