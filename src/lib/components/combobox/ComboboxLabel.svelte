<script module lang="ts">
  const BASE_CLASS = "mb-1.5 block text-ui font-bold text-neutral-fg";
</script>

<script lang="ts">
  import { ComboboxLabel as UiComboboxLabel } from "@ui-sdk/svelte/combobox";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiComboboxLabel> = $props();
</script>

<UiComboboxLabel class={cn(BASE_CLASS, className)} {...rest} />
