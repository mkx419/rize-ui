<!--
@component
`DialogContent` — フォーカストラップと背景不活性化を備えたモーダルダイアログ。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/dialog
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-dialog--default
-->

<script module lang="ts">
  const BASE_CLASS = "fixed inset-0 m-auto flex h-fit max-h-[calc(100dvh-32px)] w-[min(480px,calc(100vw-32px))] flex-col gap-4 overflow-y-auto rounded-sm border border-neutral-border-strong bg-neutral-bg-elevated p-6 text-neutral-fg transition-[opacity,scale,translate] duration-200 ease-out motion-reduce:transition-none data-starting-style:translate-y-2 data-starting-style:scale-96 data-starting-style:opacity-0 data-ending-style:translate-y-2 data-ending-style:scale-96 data-ending-style:opacity-0 data-ending-style:duration-150";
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
    showClose?: boolean;
  }

  let {
    showClose = true,
    class: className,
    children: userChildren,
    ...rest
  }: ContentProps = $props();
</script>

<UiDialogBackdrop
  class="fixed inset-0 bg-overlay-backdrop transition-opacity duration-200 data-starting-style:opacity-0 data-ending-style:opacity-0 data-ending-style:duration-150 motion-reduce:transition-none"
/>
<UiDialogContent class={cn(BASE_CLASS, className)} {...rest}>
  {#snippet children(state)}
    {@render userChildren?.(state)}
    {#if showClose}
      <UiDialogClose
        aria-label="閉じる"
        class="absolute top-4 end-4 inline-flex size-8 cursor-pointer items-center justify-center rounded-xs text-neutral-fg-muted transition-colors hover:bg-neutral-bg-subtle hover:text-neutral-fg"
      >
        <X aria-hidden="true" class="size-4" />
      </UiDialogClose>
    {/if}
  {/snippet}
</UiDialogContent>
