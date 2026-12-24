<!--
@component
`MenuContent` — 項目・チェックボックス・サブメニューに対応するドロップダウンメニュー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/menu
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-menu--default
-->

<script lang="ts">
  import { MenuContent as UiMenuContent } from "@ui-sdk/svelte/menu";

  import { POPUP_CARD_CONTENT } from "#lib/internal/styles.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    sideOffset = 6,
    class: className,
    ...rest
  }: Props<typeof UiMenuContent> = $props();
</script>

<UiMenuContent
  {sideOffset}
  class={cn(
    POPUP_CARD_CONTENT,
    "flex min-w-50 max-h-(--available-height) flex-col gap-1 overflow-y-auto p-1.5",
    className,
  )}
  {...rest}
/>
