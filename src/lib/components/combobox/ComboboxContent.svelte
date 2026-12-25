<!--
@component
`ComboboxContent` — 検索フィルタ付きで単一・複数選択を行えるコンボボックス。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/combobox
- Docs: https://mkx419.github.io/rize-ui/components/combobox/
-->

<script lang="ts">
  import { ComboboxContent as UiComboboxContent } from "@ui-sdk/svelte/combobox";

  import { POPUP_LIST_CONTENT } from "#lib/internal/styles.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    sideOffset = 6,
    class: className,
    ...rest
  }: Props<typeof UiComboboxContent> = $props();
</script>

<UiComboboxContent
  {sideOffset}
  class={cn(POPUP_LIST_CONTENT, className)}
  {...rest}
/>
