<!--
@component
`AlertDialog` — 破壊的操作などの確認に特化したモーダルダイアログ。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/alert-dialog
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-alertdialog--default
-->

<script lang="ts">
  import { AlertDialog as UiAlertDialog } from "@ui-sdk/svelte/alert-dialog";

  import type { Props } from "#lib/types.js";

  let { open = $bindable(), ...rest }: Props<typeof UiAlertDialog> = $props();
</script>

<UiAlertDialog bind:open {...rest} />
