<!--
@component
`HoverCard` — ホバーやフォーカスで補足情報をプレビュー表示するホバーカード。

- Category: Overlays
- UI SDK: https://ui-sdk.dev/docs/svelte/components/hover-card
- Docs: https://mkx419.github.io/rize-ui/components/hover-card/
-->

<script lang="ts">
  import { HoverCard as UiHoverCard } from "@ui-sdk/svelte/hover-card";

  import type { Props } from "#lib/types.js";

  let { open = $bindable(), ...rest }: Props<typeof UiHoverCard> = $props();
</script>

<UiHoverCard bind:open {...rest} />
