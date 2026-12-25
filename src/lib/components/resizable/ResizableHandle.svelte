<!--
@component
`ResizableHandle` — ポインター・キーボード双方で領域比率を変更できるリサイズパネル。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/resizable
- Docs: https://mkx419.github.io/rize-ui/components/resizable/
-->

<script module lang="ts">
  const BASE_CLASS =
    "relative flex shrink-0 items-center justify-center bg-neutral-border transition-colors " +
    "hover:bg-primary-border " +
    "data-dragging:bg-primary-solid " +
    "data-[orientation=horizontal]:w-1.5 data-[orientation=horizontal]:cursor-col-resize " +
    "data-[orientation=vertical]:h-1.5 data-[orientation=vertical]:cursor-row-resize";
</script>

<script lang="ts">
  import GripVertical from "@lucide/svelte/icons/grip-vertical";
  import { ResizableHandle as UiResizableHandle } from "@ui-sdk/svelte/resizable";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  interface HandleProps extends Props<typeof UiResizableHandle> {
    /** ハンドル中央にグリップアイコンを表示します。 */
    withHandle?: boolean;
  }

  let {
    withHandle = true,
    class: className,
    ...rest
  }: HandleProps = $props();
</script>

<UiResizableHandle class={cn(BASE_CLASS, className)} {...rest}>
  {#if withHandle}
    <span
      aria-hidden="true"
      class="z-10 inline-flex h-6 w-3.5 items-center justify-center rounded-xs border border-neutral-border-strong bg-neutral-bg-elevated text-neutral-fg-muted in-data-[orientation=vertical]:h-3.5 in-data-[orientation=vertical]:w-6 in-data-[orientation=vertical]:[&>svg]:rotate-90"
    >
      <GripVertical class="size-3" />
    </span>
  {/if}
</UiResizableHandle>
