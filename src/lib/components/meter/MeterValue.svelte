<script module lang="ts">
  const BASE_CLASS = "font-mono text-caption font-bold text-neutral-fg-muted";
</script>

<script lang="ts">
  import { MeterValue as UiMeterValue } from "@ui-sdk/svelte/meter";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiMeterValue> = $props();
</script>

<UiMeterValue class={cn(BASE_CLASS, className)} {...rest} />
