<script lang="ts">
  import { StepperNext as UiStepperNext } from "@ui-sdk/svelte/stepper";

  import { buttonVariants } from "#lib/components/button/variants.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    variant = "solid",
    color = "primary",
    size,
    class: className,
    render,
    ...rest
  }: Props<typeof UiStepperNext, typeof buttonVariants> = $props();
</script>

<UiStepperNext
  {render}
  class={render ? className : cn(buttonVariants({ variant, color, size }), className)}
  {...rest}
/>
