<script module lang="ts">
  const BASE_CLASS = "block text-ui font-bold text-neutral-fg data-upcoming:text-neutral-fg-muted";
</script>

<script lang="ts">
  import { StepperTitle as UiStepperTitle } from "@ui-sdk/svelte/stepper";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiStepperTitle> = $props();
</script>

<UiStepperTitle class={cn(BASE_CLASS, className)} {...rest} />
