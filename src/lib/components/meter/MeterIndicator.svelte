<script module lang="ts">
  const BASE_CLASS = "h-full rounded-full bg-primary-solid transition-[width,background-color] duration-200 motion-reduce:transition-none in-data-[optimum=optimum]:bg-success-solid in-data-[optimum=suboptimal]:bg-warning-solid in-data-[optimum=even-less-good]:bg-danger-solid";
</script>

<script lang="ts">
  import { MeterIndicator as UiMeterIndicator } from "@ui-sdk/svelte/meter";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiMeterIndicator> = $props();
</script>

<UiMeterIndicator class={cn(BASE_CLASS, className)} {...rest} />
