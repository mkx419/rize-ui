<!--
@component
`ComboboxLabel` — 検索フィルタ付きで単一・複数選択を行えるコンボボックス。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/combobox
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-combobox--single
-->

<script module lang="ts">
  const BASE_CLASS = "mb-1.5 block text-ui font-bold text-neutral-fg";
</script>

<script lang="ts">
  import { ComboboxLabel as UiComboboxLabel } from "@ui-sdk/svelte/combobox";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiComboboxLabel> = $props();
</script>

<UiComboboxLabel class={cn(BASE_CLASS, className)} {...rest} />
