<!--
@component
`Menu` — 項目・チェックボックス・サブメニューに対応するドロップダウンメニュー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/menu
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-menu--default
-->

<script lang="ts">
  import { Menu as UiMenu } from "@ui-sdk/svelte/menu";

  import type { Props } from "#lib/types.js";

  let { open = $bindable(), ...rest }: Props<typeof UiMenu> = $props();
</script>

<UiMenu bind:open {...rest} />
