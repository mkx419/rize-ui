<!--
@component
`Popover` — トリガー付近に補足 UI やフォームを重ねるポップオーバー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/popover
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-popover--default
-->

<script lang="ts">
  import { Popover as UiPopover } from "@ui-sdk/svelte/popover";

  import type { Props } from "#lib/types.js";

  let { open = $bindable(), ...rest }: Props<typeof UiPopover> = $props();
</script>

<UiPopover bind:open {...rest} />
