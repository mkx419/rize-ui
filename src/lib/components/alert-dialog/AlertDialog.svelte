<!--
@component
`AlertDialog` — 破壊的操作などの確認に特化したモーダルダイアログ。

- Category: Overlays
- UI SDK: https://ui-sdk.dev/docs/svelte/components/alert-dialog
- Docs: https://mkx419.github.io/rize-ui/components/alert-dialog/
-->

<script lang="ts">
  import { AlertDialog as UiAlertDialog } from "@ui-sdk/svelte/alert-dialog";

  import type { Props } from "#lib/types.js";

  let { open = $bindable(), ...rest }: Props<typeof UiAlertDialog> = $props();
</script>

<UiAlertDialog bind:open {...rest} />
