<!--
@component
`DialogContent` — フォーカストラップと背景不活性化を備えたモーダルダイアログ。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/dialog
- Docs: https://mkx419.github.io/rize-ui/components/dialog/
-->

<script module lang="ts">
  import {
    MODAL_BACKDROP,
    MODAL_CLOSE_BTN,
    MODAL_CONTENT,
  } from "#lib/internal/styles.js";

  const BASE_CLASS = `w-[min(480px,calc(100vw-32px))] ${MODAL_CONTENT}`;
</script>

<script lang="ts">
  import X from "@lucide/svelte/icons/x";
  import {
    DialogBackdrop as UiDialogBackdrop,
    DialogClose as UiDialogClose,
    DialogContent as UiDialogContent,
  } from "@ui-sdk/svelte/dialog";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  interface ContentProps
    extends Props<typeof UiDialogContent> {
    /** 右上に閉じる（×）ボタンを表示します。 */
    showClose?: boolean;
  }

  let {
    showClose = true,
    class: className,
    children: userChildren,
    ...rest
  }: ContentProps = $props();
</script>

<UiDialogBackdrop class={MODAL_BACKDROP} />
<UiDialogContent class={cn(BASE_CLASS, className)} {...rest}>
  {#snippet children(state)}
    {@render userChildren?.(state)}
    {#if showClose}
      <UiDialogClose aria-label="閉じる" class={MODAL_CLOSE_BTN}>
        <X aria-hidden="true" class="size-4" />
      </UiDialogClose>
    {/if}
  {/snippet}
</UiDialogContent>
