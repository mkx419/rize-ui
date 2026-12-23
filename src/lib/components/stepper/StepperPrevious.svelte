<script lang="ts">
  import { StepperPrevious as UiStepperPrevious } from "@ui-sdk/svelte/stepper";

  import { buttonVariants } from "#lib/components/button/variants.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    variant = "outline",
    color,
    size,
    class: className,
    render,
    ...rest
  }: Props<typeof UiStepperPrevious, typeof buttonVariants> = $props();
</script>

<UiStepperPrevious
  {render}
  class={render ? className : cn(buttonVariants({ variant, color, size }), className)}
  {...rest}
/>
