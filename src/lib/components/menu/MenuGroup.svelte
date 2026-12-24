<!--
@component
`MenuGroup` — 項目・チェックボックス・サブメニューに対応するドロップダウンメニュー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/menu
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-menu--default
-->

<script module lang="ts">
  const BASE_CLASS = "flex flex-col gap-1 py-0.5";
</script>

<script lang="ts">
  import { MenuGroup as UiMenuGroup } from "@ui-sdk/svelte/menu";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiMenuGroup> = $props();
</script>

<UiMenuGroup class={cn(BASE_CLASS, className)} {...rest} />
