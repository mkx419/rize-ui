<!--
@component
`Combobox` — 検索フィルタ付きで単一・複数選択（チップ表示対応）を行えるコンボボックス。

- Category: Forms
- UI SDK: https://ui-sdk.dev/docs/svelte/components/combobox
- Docs: https://mkx419.github.io/rize-ui/components/combobox/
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
