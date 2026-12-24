<!--
@component
`Tooltip` — ホバーとキーボードフォーカスで短いヒントを表示するツールチップ。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/tooltip
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-tooltip--default
-->

<script lang="ts">
  import { Tooltip as UiTooltip } from "@ui-sdk/svelte/tooltip";

  import type { Props } from "#lib/types.js";

  let { open = $bindable(), ...rest }: Props<typeof UiTooltip> = $props();
</script>

<UiTooltip bind:open {...rest} />
