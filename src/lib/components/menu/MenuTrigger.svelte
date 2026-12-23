<script lang="ts">
  import { MenuTrigger as UiMenuTrigger } from "@ui-sdk/svelte/menu";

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
  }: Props<typeof UiMenuTrigger, typeof buttonVariants> = $props();
</script>

<UiMenuTrigger
  {render}
  class={render ? className : cn(buttonVariants({ variant, color, size }), className)}
  {...rest}
/>
