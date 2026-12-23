<script lang="ts">
  import { AlertDialog as UiAlertDialog } from "@ui-sdk/svelte/alert-dialog";

  import type { Props } from "#lib/types.js";

  let { open = $bindable(), ...rest }: Props<typeof UiAlertDialog> = $props();
</script>

<UiAlertDialog bind:open {...rest} />
