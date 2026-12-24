<!--
@component
`Dialog` — フォーカストラップと背景不活性化を備えたモーダルダイアログ。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/dialog
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-dialog--default
-->

<script lang="ts">
  import { Dialog as UiDialog } from "@ui-sdk/svelte/dialog";

  import type { Props } from "#lib/types.js";

  let { open = $bindable(), ...rest }: Props<typeof UiDialog> = $props();
</script>

<UiDialog bind:open {...rest} />
