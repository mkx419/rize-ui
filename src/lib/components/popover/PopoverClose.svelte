<script lang="ts">
  import { PopoverClose as UiPopoverClose } from "@ui-sdk/svelte/popover";

  import { buttonVariants } from "#lib/components/button/variants.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    variant = "outline",
    color,
    size = "sm",
    class: className,
    render,
    ...rest
  }: Props<typeof UiPopoverClose, typeof buttonVariants> = $props();
</script>

<UiPopoverClose
  {render}
  class={render ? className : cn(buttonVariants({ variant, color, size }), className)}
  {...rest}
/>
