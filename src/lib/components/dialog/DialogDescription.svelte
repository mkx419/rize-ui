<!--
@component
`DialogDescription` — フォーカストラップと背景不活性化を備えたモーダルダイアログ。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/dialog
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-dialog--default
-->

<script module lang="ts">
  import { MODAL_DESCRIPTION } from "#lib/internal/styles.js";

  const BASE_CLASS = MODAL_DESCRIPTION;
</script>

<script lang="ts">
  import { DialogDescription as UiDialogDescription } from "@ui-sdk/svelte/dialog";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiDialogDescription> = $props();
</script>

<UiDialogDescription class={cn(BASE_CLASS, className)} {...rest} />
