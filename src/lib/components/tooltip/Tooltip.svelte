<script lang="ts">
  import { Tooltip as UiTooltip } from "@ui-sdk/svelte/tooltip";

  import type { Props } from "#lib/types.js";

  let { open = $bindable(), ...rest }: Props<typeof UiTooltip> = $props();
</script>

<UiTooltip bind:open {...rest} />
