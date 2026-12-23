<script module lang="ts">
  const BASE_CLASS = "flex w-64 flex-col gap-3 rounded-xl border border-neutral-border bg-neutral-bg-elevated p-3 text-neutral-fg data-disabled:opacity-60";
</script>

<script lang="ts">
  import { ColorPicker as UiColorPicker } from "@ui-sdk/svelte/color-picker";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    value = $bindable(),
    class: className,
    ...rest
  }: Props<typeof UiColorPicker> = $props();
</script>

<UiColorPicker bind:value class={cn(BASE_CLASS, className)} {...rest} />
