<script module lang="ts">
  const BASE_CLASS = "min-h-9 w-full rounded-md border border-neutral-border-strong bg-neutral-bg px-2.5 py-1.5 font-mono text-caption text-neutral-fg transition-colors hover:border-neutral-fg";
</script>

<script lang="ts">
  import { ColorPickerInput as UiColorPickerInput } from "@ui-sdk/svelte/color-picker";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiColorPickerInput> = $props();
</script>

<UiColorPickerInput class={cn(BASE_CLASS, className)} {...rest} />
