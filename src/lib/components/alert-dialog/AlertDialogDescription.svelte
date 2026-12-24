<!--
@component
`AlertDialogDescription` — 破壊的操作などの確認に特化したモーダルダイアログ。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/alert-dialog
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-alertdialog--default
-->

<script module lang="ts">
  import { MODAL_DESCRIPTION } from "#lib/internal/styles.js";

  const BASE_CLASS = MODAL_DESCRIPTION;
</script>

<script lang="ts">
  import { AlertDialogDescription as UiAlertDialogDescription } from "@ui-sdk/svelte/alert-dialog";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiAlertDialogDescription> =
    $props();
</script>

<UiAlertDialogDescription
  class={cn(BASE_CLASS, className)}
  {...rest}
/>
