<!--
@component
`ListboxSeparator` — インライン表示のままキーボードで単一・複数選択できるリストボックス。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/listbox
- Docs: https://mkx419.github.io/rize-ui/components/listbox/
-->

<script lang="ts">
  import { ListboxSeparator as UiListboxSeparator } from "@ui-sdk/svelte/listbox";

  import { POPUP_SEPARATOR } from "#lib/internal/styles.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    class: className,
    ...rest
  }: Props<typeof UiListboxSeparator> = $props();
</script>

<UiListboxSeparator class={cn(POPUP_SEPARATOR, className)} {...rest} />
