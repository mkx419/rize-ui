<script lang="ts">
  import { Drawer as UiDrawer } from "@ui-sdk/svelte/drawer";

  import type { Props } from "#lib/types.js";

  let { open = $bindable(), ...rest }: Props<typeof UiDrawer> = $props();
</script>

<UiDrawer bind:open {...rest} />
