<script lang="ts">
  import { AutocompleteInput as UiAutocompleteInput } from "@ui-sdk/svelte/autocomplete";

  import { TEXT_INPUT_BOX } from "#lib/internal/styles.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    class: className,
    ...rest
  }: Props<typeof UiAutocompleteInput> = $props();
</script>

<UiAutocompleteInput class={cn(TEXT_INPUT_BOX, className)} {...rest} />
