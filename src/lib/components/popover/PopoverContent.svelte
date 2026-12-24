<!--
@component
`PopoverContent` — トリガー付近に補足 UI やフォームを重ねるポップオーバー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/popover
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-popover--default
-->

<script lang="ts">
  import { PopoverContent as UiPopoverContent } from "@ui-sdk/svelte/popover";

  import { POPUP_CARD_CONTENT } from "#lib/internal/styles.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    sideOffset = 8,
    class: className,
    ...rest
  }: Props<typeof UiPopoverContent> = $props();
</script>

<UiPopoverContent
  {sideOffset}
  class={cn(
    POPUP_CARD_CONTENT,
    "w-80 max-w-[calc(100vw-24px)] max-h-(--available-height) overflow-y-auto p-4 data-[side=left]:data-starting-style:translate-x-1 data-[side=right]:data-starting-style:-translate-x-1",
    className,
  )}
  {...rest}
/>
