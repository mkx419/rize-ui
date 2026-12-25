<!--
@component
`Menu` — 項目・チェックボックス・サブメニューに対応するドロップダウンメニュー。

- Category: Overlays
- UI SDK: https://ui-sdk.dev/docs/svelte/components/menu
- Docs: https://mkx419.github.io/rize-ui/components/menu/
-->

<script lang="ts">
  import { Menu as UiMenu } from "@ui-sdk/svelte/menu";

  import type { Props } from "#lib/types.js";

  let { open = $bindable(), ...rest }: Props<typeof UiMenu> = $props();
</script>

<UiMenu bind:open {...rest} />
