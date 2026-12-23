<script lang="ts">
  import { Dialog as UiDialog } from "@ui-sdk/svelte/dialog";

  import type { Props } from "#lib/types.js";

  let { open = $bindable(), ...rest }: Props<typeof UiDialog> = $props();
</script>

<UiDialog bind:open {...rest} />
