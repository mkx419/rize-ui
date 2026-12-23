<script module lang="ts">
  const BASE_CLASS = "inline-flex shrink-0 cursor-pointer items-center gap-2.5 rounded-md text-start transition-opacity data-disabled:cursor-not-allowed data-disabled:opacity-50";
</script>

<script lang="ts">
  import { StepperTrigger as UiStepperTrigger } from "@ui-sdk/svelte/stepper";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiStepperTrigger> = $props();
</script>

<UiStepperTrigger class={cn(BASE_CLASS, className)} {...rest} />
