<script module lang="ts">
  const BASE_CLASS = "flex w-full flex-col gap-6";
</script>

<script lang="ts">
  import { Stepper as UiStepper } from "@ui-sdk/svelte/stepper";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    value = $bindable(),
    class: className,
    ...rest
  }: Props<typeof UiStepper> = $props();
</script>

<UiStepper bind:value class={cn(BASE_CLASS, className)} {...rest} />
