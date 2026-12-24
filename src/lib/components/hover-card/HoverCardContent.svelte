<!--
@component
`HoverCardContent` — ホバーやフォーカスで補足情報をプレビューするホバーカード。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/hover-card
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-hovercard--default
-->

<script lang="ts">
  import { HoverCardContent as UiHoverCardContent } from "@ui-sdk/svelte/hover-card";

  import { POPUP_CARD_CONTENT } from "#lib/internal/styles.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    sideOffset = 8,
    class: className,
    ...rest
  }: Props<typeof UiHoverCardContent> = $props();
</script>

<UiHoverCardContent
  {sideOffset}
  class={cn(POPUP_CARD_CONTENT, "w-72 max-w-[calc(100vw-24px)] p-4", className)}
  {...rest}
/>
