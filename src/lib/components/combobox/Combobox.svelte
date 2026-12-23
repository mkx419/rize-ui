<script lang="ts">
  import { Combobox as UiCombobox } from "@ui-sdk/svelte/combobox";

  import type { Props } from "#lib/types.js";

  let {
    value = $bindable(),
    open = $bindable(),
    query = $bindable(),
    ...rest
  }: Props<typeof UiCombobox> = $props();
</script>

<UiCombobox bind:value bind:open bind:query {...rest} />
