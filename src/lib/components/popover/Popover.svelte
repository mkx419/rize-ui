<!--
@component
`Popover` — トリガー付近にリッチな補足 UI や操作フォームを重ねるポップオーバー。

- Category: Overlays
- UI SDK: https://ui-sdk.dev/docs/svelte/components/popover
- Docs: https://mkx419.github.io/rize-ui/components/popover/
-->

<script lang="ts">
  import { Popover as UiPopover } from "@ui-sdk/svelte/popover";

  import type { Props } from "#lib/types.js";

  let { open = $bindable(), ...rest }: Props<typeof UiPopover> = $props();
</script>

<UiPopover bind:open {...rest} />
