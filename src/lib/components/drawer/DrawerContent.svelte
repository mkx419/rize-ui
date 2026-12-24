<!--
@component
`DrawerContent` — 画面の上下左右から引き出すフラットなサイドシート／ドロワー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/drawer
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-drawer--right
-->

<script module lang="ts">
  const BASE_CLASS = "flex flex-col gap-4 bg-neutral-bg-elevated p-6 text-neutral-fg data-[side=right]:h-dvh data-[side=right]:w-95 data-[side=right]:max-w-[90vw] data-[side=right]:rounded-s-sm data-[side=right]:border-s data-[side=right]:border-neutral-border-strong data-[side=left]:h-dvh data-[side=left]:w-95 data-[side=left]:max-w-[90vw] data-[side=left]:rounded-e-sm data-[side=left]:border-e data-[side=left]:border-neutral-border-strong data-[side=bottom]:max-h-[85dvh] data-[side=bottom]:w-full data-[side=bottom]:rounded-t-sm data-[side=bottom]:border-t data-[side=bottom]:border-neutral-border-strong data-[side=top]:max-h-[85dvh] data-[side=top]:w-full data-[side=top]:rounded-b-sm data-[side=top]:border-b data-[side=top]:border-neutral-border-strong";
</script>

<script lang="ts">
  import X from "@lucide/svelte/icons/x";
  import {
    DrawerBackdrop as UiDrawerBackdrop,
    DrawerClose as UiDrawerClose,
    DrawerContent as UiDrawerContent,
  } from "@ui-sdk/svelte/drawer";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  interface ContentProps
    extends Props<typeof UiDrawerContent> {
    showClose?: boolean;
  }

  let {
    showClose = true,
    class: className,
    children: userChildren,
    ...rest
  }: ContentProps = $props();
</script>

<UiDrawerBackdrop class="bg-overlay-backdrop" />
<UiDrawerContent class={cn(BASE_CLASS, className)} {...rest}>
  {#snippet children(state)}
    {#if state.side === "bottom"}
      <div
        class="mx-auto -mt-2 h-1 w-11 shrink-0 rounded-full bg-neutral-border-strong"
        aria-hidden="true"
      ></div>
    {/if}
    {@render userChildren?.(state)}
    {#if showClose}
      <UiDrawerClose
        aria-label="ドロワーを閉じる"
        class="absolute top-4 end-4 inline-flex size-8 cursor-pointer items-center justify-center rounded-xs text-neutral-fg-muted transition-colors hover:bg-neutral-bg-subtle hover:text-neutral-fg"
      >
        <X aria-hidden="true" class="size-4" />
      </UiDrawerClose>
    {/if}
  {/snippet}
</UiDrawerContent>
