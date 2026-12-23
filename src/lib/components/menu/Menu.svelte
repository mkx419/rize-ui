<script lang="ts">
  import { Menu as UiMenu } from "@ui-sdk/svelte/menu";

  import type { Props } from "#lib/types.js";

  let { open = $bindable(), ...rest }: Props<typeof UiMenu> = $props();
</script>

<UiMenu bind:open {...rest} />
