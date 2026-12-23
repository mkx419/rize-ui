<script module lang="ts">
  const BASE_CLASS = "w-24 min-w-0 flex-1 bg-transparent px-3 py-2 text-center font-mono text-ui text-neutral-fg outline-none shadow-none ring-0 placeholder:text-neutral-fg-muted data-disabled:cursor-not-allowed";
</script>

<script lang="ts">
  import { NumberInputControl as UiNumberInputControl } from "@ui-sdk/svelte/number-input";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiNumberInputControl> = $props();
</script>

<UiNumberInputControl class={cn(BASE_CLASS, className)} {...rest} />
