<script module lang="ts">
  const BASE_CLASS = "block text-caption text-neutral-fg-muted";
</script>

<script lang="ts">
  import { StepperDescription as UiStepperDescription } from "@ui-sdk/svelte/stepper";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiStepperDescription> = $props();
</script>

<UiStepperDescription class={cn(BASE_CLASS, className)} {...rest} />
