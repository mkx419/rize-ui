<!--
@component
`Drawer` — 画面の上下左右から引き出すフラットなサイドシート／ドロワー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/drawer
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-drawer--right
-->

<script lang="ts">
  import { Drawer as UiDrawer } from "@ui-sdk/svelte/drawer";

  import type { Props } from "#lib/types.js";

  let { open = $bindable(), ...rest }: Props<typeof UiDrawer> = $props();
</script>

<UiDrawer bind:open {...rest} />
