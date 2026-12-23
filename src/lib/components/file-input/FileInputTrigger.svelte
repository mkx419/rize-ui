<script lang="ts">
  import { FileInputTrigger as UiFileInputTrigger } from "@ui-sdk/svelte/file-input";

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
  }: Props<typeof UiFileInputTrigger, typeof buttonVariants> = $props();
</script>

<UiFileInputTrigger
  {render}
  class={render ? className : cn(buttonVariants({ variant, color, size }), className)}
  {...rest}
/>
