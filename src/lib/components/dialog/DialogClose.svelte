<script lang="ts">
  import { DialogClose as UiDialogClose } from "@ui-sdk/svelte/dialog";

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
  }: Props<typeof UiDialogClose, typeof buttonVariants> = $props();
</script>

<UiDialogClose
  {render}
  class={render ? className : cn(buttonVariants({ variant, color, size }), className)}
  {...rest}
/>
