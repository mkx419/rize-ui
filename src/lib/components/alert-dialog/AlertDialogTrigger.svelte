<script lang="ts">
  import { AlertDialogTrigger as UiAlertDialogTrigger } from "@ui-sdk/svelte/alert-dialog";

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
  }: Props<typeof UiAlertDialogTrigger, typeof buttonVariants> = $props();
</script>

<UiAlertDialogTrigger
  {render}
  class={render ? className : cn(buttonVariants({ variant, color, size }), className)}
  {...rest}
/>
