<!--
@component
`Tooltip` — ホバーとキーボードフォーカスで短いヒントを表示するツールチップ。

- Category: Overlays
- UI SDK: https://ui-sdk.dev/docs/svelte/components/tooltip
- Docs: https://mkx419.github.io/rize-ui/components/tooltip/
-->

<script lang="ts">
  import { Tooltip as UiTooltip } from "@ui-sdk/svelte/tooltip";

  import type { Props } from "#lib/types.js";

  let { open = $bindable(), ...rest }: Props<typeof UiTooltip> = $props();
</script>

<UiTooltip bind:open {...rest} />
