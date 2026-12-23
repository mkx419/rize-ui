<script lang="ts">
  import { Autocomplete as UiAutocomplete } from "@ui-sdk/svelte/autocomplete";

  import type { Props } from "#lib/types.js";

  let {
    value = $bindable(),
    open = $bindable(),
    ...rest
  }: Props<typeof UiAutocomplete> = $props();
</script>

<UiAutocomplete bind:value bind:open {...rest} />
