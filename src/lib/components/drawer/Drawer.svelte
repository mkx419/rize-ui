<!--
@component
`Drawer` — 画面の上下左右から引き出すフラットなサイドシート／ドロワー。

- Category: Overlays
- UI SDK: https://ui-sdk.dev/docs/svelte/components/drawer
- Docs: https://mkx419.github.io/rize-ui/components/drawer/
-->

<script lang="ts">
  import { Drawer as UiDrawer } from "@ui-sdk/svelte/drawer";

  import type { Props } from "#lib/types.js";

  let { open = $bindable(), ...rest }: Props<typeof UiDrawer> = $props();
</script>

<UiDrawer bind:open {...rest} />
