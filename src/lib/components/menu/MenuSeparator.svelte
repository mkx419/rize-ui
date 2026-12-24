<!--
@component
`MenuSeparator` — 項目・チェックボックス・サブメニューに対応するドロップダウンメニュー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/menu
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-menu--default
-->

<script lang="ts">
  import { MenuSeparator as UiMenuSeparator } from "@ui-sdk/svelte/menu";

  import { POPUP_SEPARATOR } from "#lib/internal/styles.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let { class: className, ...rest }: Props<typeof UiMenuSeparator> = $props();
</script>

<UiMenuSeparator class={cn(POPUP_SEPARATOR, className)} {...rest} />
