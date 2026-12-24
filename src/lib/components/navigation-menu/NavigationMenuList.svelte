<!--
@component
`NavigationMenuList` — サイトナビゲーションと展開パネルを管理するナビゲーションメニュー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/navigation-menu
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-navigationmenu--default
-->

<script module lang="ts">
  const BASE_CLASS = "flex items-center gap-1";
</script>

<script lang="ts">
  import { NavigationMenuList as UiNavigationMenuList } from "@ui-sdk/svelte/navigation-menu";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiNavigationMenuList> = $props();
</script>

<UiNavigationMenuList class={cn(BASE_CLASS, className)} {...rest} />
