<script module lang="ts">
  const BASE_CLASS = "mt-1 text-caption text-neutral-fg-muted";
</script>

<script lang="ts">
  import { PopoverDescription as UiPopoverDescription } from "@ui-sdk/svelte/popover";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiPopoverDescription> = $props();
</script>

<UiPopoverDescription
  class={cn(BASE_CLASS, className)}
  {...rest}
/>
