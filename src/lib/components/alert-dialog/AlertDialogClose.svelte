<script lang="ts">
  import { AlertDialogClose as UiAlertDialogClose } from "@ui-sdk/svelte/alert-dialog";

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
  }: Props<typeof UiAlertDialogClose, typeof buttonVariants> = $props();
</script>

<UiAlertDialogClose
  {render}
  class={render ? className : cn(buttonVariants({ variant, color, size }), className)}
  {...rest}
/>
