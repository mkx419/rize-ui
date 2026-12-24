<!--
@component
`DialogTitle` — フォーカストラップと背景不活性化を備えたモーダルダイアログ。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/dialog
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-dialog--default
-->

<script module lang="ts">
  const BASE_CLASS = "text-heading font-bold text-neutral-fg";
</script>

<script lang="ts">
  import { DialogTitle as UiDialogTitle } from "@ui-sdk/svelte/dialog";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiDialogTitle> = $props();
</script>

<UiDialogTitle class={cn(BASE_CLASS, className)} {...rest} />
