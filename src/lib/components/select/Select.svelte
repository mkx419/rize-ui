<script lang="ts">
  import { Select as UiSelect } from "@ui-sdk/svelte/select";

  import type { Props } from "#lib/types.js";

  let {
    value = $bindable(),
    open = $bindable(),
    ...rest
  }: Props<typeof UiSelect> = $props();
</script>

<UiSelect bind:value bind:open {...rest} />
