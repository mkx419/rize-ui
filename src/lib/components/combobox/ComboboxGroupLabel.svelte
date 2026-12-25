<!--
@component
`ComboboxGroupLabel` — 検索フィルタ付きで単一・複数選択を行えるコンボボックス。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/combobox
- Docs: https://mkx419.github.io/rize-ui/components/combobox/
-->

<script lang="ts">
  import { ComboboxGroupLabel as UiComboboxGroupLabel } from "@ui-sdk/svelte/combobox";

  import { POPUP_GROUP_LABEL } from "#lib/internal/styles.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    class: className,
    ...rest
  }: Props<typeof UiComboboxGroupLabel> = $props();
</script>

<UiComboboxGroupLabel class={cn(POPUP_GROUP_LABEL, className)} {...rest} />
