<script lang="ts">
  import { Popover as UiPopover } from "@ui-sdk/svelte/popover";

  import type { Props } from "#lib/types.js";

  let { open = $bindable(), ...rest }: Props<typeof UiPopover> = $props();
</script>

<UiPopover bind:open {...rest} />
