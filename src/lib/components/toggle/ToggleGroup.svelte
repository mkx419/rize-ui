<script module lang="ts">
  const BASE_CLASS = "inline-flex items-center gap-1 rounded-lg border border-neutral-border bg-neutral-bg p-1 data-[orientation=vertical]:flex-col";
</script>

<script lang="ts">
  import { ToggleGroup as UiToggleGroup } from "@ui-sdk/svelte/toggle";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    value = $bindable(),
    class: className,
    ...rest
  }: Props<typeof UiToggleGroup> = $props();
</script>

<UiToggleGroup
  bind:value
  class={cn(BASE_CLASS, className)}
  {...rest}
/>
