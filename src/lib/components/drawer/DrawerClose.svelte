<script lang="ts">
  import { DrawerClose as UiDrawerClose } from "@ui-sdk/svelte/drawer";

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
  }: Props<typeof UiDrawerClose, typeof buttonVariants> = $props();
</script>

<UiDrawerClose
  {render}
  class={render ? className : cn(buttonVariants({ variant, color, size }), className)}
  {...rest}
/>
