<!--
@component
`MenuGroupLabel` — 項目・チェックボックス・サブメニューに対応するドロップダウンメニュー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/menu
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-menu--default
-->

<script module lang="ts">
  const BASE_CLASS = "px-2.5 py-1 text-caption font-bold text-neutral-fg-muted";
</script>

<script lang="ts">
  import { MenuGroupLabel as UiMenuGroupLabel } from "@ui-sdk/svelte/menu";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiMenuGroupLabel> = $props();
</script>

<UiMenuGroupLabel class={cn(BASE_CLASS, className)} {...rest} />
