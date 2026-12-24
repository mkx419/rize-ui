<!--
@component
`ComboboxSeparator` — 検索フィルタ付きで単一・複数選択を行えるコンボボックス。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/combobox
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-combobox--single
-->

<script lang="ts">
  import { ComboboxSeparator as UiComboboxSeparator } from "@ui-sdk/svelte/combobox";

  import { POPUP_SEPARATOR } from "#lib/internal/styles.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    class: className,
    ...rest
  }: Props<typeof UiComboboxSeparator> = $props();
</script>

<UiComboboxSeparator class={cn(POPUP_SEPARATOR, className)} {...rest} />
