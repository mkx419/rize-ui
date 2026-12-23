<script lang="ts">
  import { AutocompleteEmpty as UiAutocompleteEmpty } from "@ui-sdk/svelte/autocomplete";

  import { POPUP_EMPTY } from "#lib/internal/styles.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    class: className,
    ...rest
  }: Props<typeof UiAutocompleteEmpty> = $props();
</script>

<UiAutocompleteEmpty class={cn(POPUP_EMPTY, className)} {...rest} />
