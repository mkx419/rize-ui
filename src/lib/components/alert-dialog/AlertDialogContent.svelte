<!--
@component
`AlertDialogContent` — 破壊的操作などの確認に特化したモーダルダイアログ。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/alert-dialog
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-alertdialog--default
-->

<script module lang="ts">
  const BASE_CLASS = "fixed inset-0 m-auto flex h-fit max-h-[calc(100dvh-32px)] w-[min(440px,calc(100vw-32px))] flex-col gap-4 overflow-y-auto rounded-sm border border-neutral-border-strong bg-neutral-bg-elevated p-6 text-neutral-fg transition-[opacity,scale,translate] duration-200 ease-out motion-reduce:transition-none data-starting-style:translate-y-2 data-starting-style:scale-96 data-starting-style:opacity-0 data-ending-style:translate-y-2 data-ending-style:scale-96 data-ending-style:opacity-0 data-ending-style:duration-150";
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

<UiAlertDialogBackdrop
  class="fixed inset-0 bg-overlay-backdrop transition-opacity duration-200 data-starting-style:opacity-0 data-ending-style:opacity-0 data-ending-style:duration-150 motion-reduce:transition-none"
/>
<UiAlertDialogContent class={cn(BASE_CLASS, className)} {...rest} />
