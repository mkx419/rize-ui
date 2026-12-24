<!--
@component
`Combobox` — 検索フィルタ付きで単一・複数選択を行えるコンボボックス。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/combobox
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-combobox--single
-->

<script lang="ts">
  import { Combobox as UiCombobox } from "@ui-sdk/svelte/combobox";

  import type { Props } from "#lib/types.js";

  let {
    value = $bindable(),
    open = $bindable(),
    query = $bindable(),
    ...rest
  }: Props<typeof UiCombobox> = $props();
</script>

<UiCombobox bind:value bind:open bind:query {...rest} />
