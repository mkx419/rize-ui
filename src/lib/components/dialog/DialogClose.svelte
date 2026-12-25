<!--
@component
`DialogClose` — フォーカストラップと背景不活性化を備えたモーダルダイアログ。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/dialog
- Docs: https://mkx419.github.io/rize-ui/components/dialog/
-->

<script lang="ts">
  import { DialogClose as UiDialogClose } from "@ui-sdk/svelte/dialog";

  import { buttonVariants } from "#lib/components/button/variants.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    variant = "secondary",
    size,
    class: className,
    render,
    ...rest
  }: Props<typeof UiDialogClose, typeof buttonVariants> = $props();
</script>

<UiDialogClose
  {render}
  class={render ? className : cn(buttonVariants({ variant, size }), className)}
  {...rest}
/>
