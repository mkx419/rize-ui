<!--
@component
`ListboxGroupLabel` — インライン表示のままキーボードで単一・複数選択できるリストボックス。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/listbox
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-listbox--single
-->

<script lang="ts">
  import { ListboxGroupLabel as UiListboxGroupLabel } from "@ui-sdk/svelte/listbox";

  import { POPUP_GROUP_LABEL } from "#lib/internal/styles.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    class: className,
    ...rest
  }: Props<typeof UiListboxGroupLabel> = $props();
</script>

<UiListboxGroupLabel class={cn(POPUP_GROUP_LABEL, className)} {...rest} />
