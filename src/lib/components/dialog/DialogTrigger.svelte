<script lang="ts">
  import { DialogTrigger as UiDialogTrigger } from "@ui-sdk/svelte/dialog";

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
  }: Props<typeof UiDialogTrigger, typeof buttonVariants> = $props();
</script>

<UiDialogTrigger
  {render}
  class={render ? className : cn(buttonVariants({ variant, color, size }), className)}
  {...rest}
/>
