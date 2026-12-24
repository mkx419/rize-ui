<!--
@component
`AlertDialogContent` — 破壊的操作などの確認に特化したモーダルダイアログ。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/alert-dialog
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-alertdialog--default
-->

<script module lang="ts">
  import { MODAL_BACKDROP, MODAL_CONTENT } from "#lib/internal/styles.js";

  const BASE_CLASS = `w-[min(440px,calc(100vw-32px))] ${MODAL_CONTENT}`;
</script>

<script lang="ts">
  import {
    AlertDialogBackdrop as UiAlertDialogBackdrop,
    AlertDialogContent as UiAlertDialogContent,
  } from "@ui-sdk/svelte/alert-dialog";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiAlertDialogContent> = $props();
</script>

<UiAlertDialogBackdrop class={MODAL_BACKDROP} />
<UiAlertDialogContent class={cn(BASE_CLASS, className)} {...rest} />
