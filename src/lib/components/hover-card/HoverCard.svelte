<script lang="ts">
  import { HoverCard as UiHoverCard } from "@ui-sdk/svelte/hover-card";

  import type { Props } from "#lib/types.js";

  let { open = $bindable(), ...rest }: Props<typeof UiHoverCard> = $props();
</script>

<UiHoverCard bind:open {...rest} />
