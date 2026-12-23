<script lang="ts">
  import { DrawerTrigger as UiDrawerTrigger } from "@ui-sdk/svelte/drawer";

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
  }: Props<typeof UiDrawerTrigger, typeof buttonVariants> = $props();
</script>

<UiDrawerTrigger
  {render}
  class={render ? className : cn(buttonVariants({ variant, color, size }), className)}
  {...rest}
/>
