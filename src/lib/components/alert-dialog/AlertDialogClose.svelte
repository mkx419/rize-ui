<!--
@component
`AlertDialogClose` — 破壊的操作などの確認に特化したモーダルダイアログ。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/alert-dialog
- Docs: https://mkx419.github.io/rize-ui/components/alert-dialog/
-->

<script lang="ts">
  import { AlertDialogClose as UiAlertDialogClose } from "@ui-sdk/svelte/alert-dialog";

  import { buttonVariants } from "#lib/components/button/variants.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    variant = "secondary",
    size,
    class: className,
    render,
    ...rest
  }: Props<typeof UiAlertDialogClose, typeof buttonVariants> = $props();
</script>

<UiAlertDialogClose
  {render}
  class={render ? className : cn(buttonVariants({ variant, size }), className)}
  {...rest}
/>
