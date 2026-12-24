<!--
@component
`NavigationMenuContent` — サイトナビゲーションと展開パネルを管理するナビゲーションメニュー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/navigation-menu
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-navigationmenu--default
-->

<script lang="ts">
  import { NavigationMenuContent as UiNavigationMenuContent } from "@ui-sdk/svelte/navigation-menu";

  import { POPUP_CARD_CONTENT } from "#lib/internal/styles.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    sideOffset = 6,
    class: className,
    ...rest
  }: Props<typeof UiNavigationMenuContent> = $props();
</script>

<UiNavigationMenuContent
  {sideOffset}
  class={cn(POPUP_CARD_CONTENT, "min-w-60 p-3", className)}
  {...rest}
/>
