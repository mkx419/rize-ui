<script module lang="ts">
  const BASE_CLASS = "flex w-full items-start gap-2 data-[orientation=vertical]:flex-col";
</script>

<script lang="ts">
  import { StepperList as UiStepperList } from "@ui-sdk/svelte/stepper";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiStepperList> = $props();
</script>

<UiStepperList class={cn(BASE_CLASS, className)} {...rest} />
