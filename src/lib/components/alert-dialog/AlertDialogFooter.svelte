<!--
@component
`AlertDialogFooter` — 破壊的操作などの確認に特化したモーダルダイアログ。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/alert-dialog
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-alertdialog--default
-->

<script module lang="ts">
  import { MODAL_FOOTER } from "#lib/internal/styles.js";

  const BASE_CLASS = MODAL_FOOTER;
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  import { cn } from "#lib/utils.js";


  interface Props extends HTMLAttributes<HTMLDivElement> {
    children?: Snippet;
  }

  let { class: className, children, ...rest }: Props = $props();
</script>

<div
  data-slot="alert-dialog-footer"
  class={cn(BASE_CLASS, className)}
  {...rest}
>
  {@render children?.()}
</div>
