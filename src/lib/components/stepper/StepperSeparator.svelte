<script module lang="ts">
  const BASE_CLASS = "h-0.5 flex-1 rounded-full bg-neutral-border transition-colors data-complete:bg-success-solid group-last:hidden data-[orientation=vertical]:ms-[15px] data-[orientation=vertical]:h-6 data-[orientation=vertical]:w-0.5 data-[orientation=vertical]:flex-none";
</script>

<script lang="ts">
  import { StepperSeparator as UiStepperSeparator } from "@ui-sdk/svelte/stepper";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiStepperSeparator> = $props();
</script>

<UiStepperSeparator class={cn(BASE_CLASS, className)} {...rest} />
