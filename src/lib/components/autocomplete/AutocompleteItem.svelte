<script module lang="ts">
  const BASE_CLASS = "flex min-h-9 cursor-pointer select-none items-center gap-2 rounded-md px-2.5 py-1.5 text-ui text-neutral-fg outline-none transition-colors data-highlighted:bg-neutral-bg-subtle data-disabled:pointer-events-none data-disabled:text-neutral-fg-disabled data-disabled:opacity-60";
</script>

<script lang="ts">
  import { AutocompleteItem as UiAutocompleteItem } from "@ui-sdk/svelte/autocomplete";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiAutocompleteItem> = $props();
</script>

<UiAutocompleteItem class={cn(BASE_CLASS, className)} {...rest} />
