<!--
@component
`HoverCard` — ホバーやフォーカスで補足情報をプレビューするホバーカード。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/hover-card
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-hovercard--default
-->

<script lang="ts">
  import { HoverCard as UiHoverCard } from "@ui-sdk/svelte/hover-card";

  import type { Props } from "#lib/types.js";

  let { open = $bindable(), ...rest }: Props<typeof UiHoverCard> = $props();
</script>

<UiHoverCard bind:open {...rest} />
