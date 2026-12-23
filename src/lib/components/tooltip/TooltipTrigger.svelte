<script lang="ts">
  import { TooltipTrigger as UiTooltipTrigger } from "@ui-sdk/svelte/tooltip";

  import { buttonVariants } from "#lib/components/button/variants.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    variant,
    color,
    size,
    class: className,
    render,
    ...rest
  }: Props<typeof UiTooltipTrigger, typeof buttonVariants> = $props();
</script>

<UiTooltipTrigger
  {render}
  class={render ? className : cn(buttonVariants({ variant, color, size }), className)}
  {...rest}
/>
