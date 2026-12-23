<script module lang="ts">
  const BASE_CLASS = "mb-1.5 block text-ui font-bold text-neutral-fg";
</script>

<script lang="ts">
  import { AutocompleteLabel as UiAutocompleteLabel } from "@ui-sdk/svelte/autocomplete";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiAutocompleteLabel> = $props();
</script>

<UiAutocompleteLabel class={cn(BASE_CLASS, className)} {...rest} />
