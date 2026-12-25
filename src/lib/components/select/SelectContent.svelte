<!--
@component
`SelectContent` — ポップアップリストから値を選ぶアクセシブルなセレクト。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/select
- Docs: https://mkx419.github.io/rize-ui/components/select/
-->

<script lang="ts">
  import { SelectContent as UiSelectContent } from "@ui-sdk/svelte/select";

  import { POPUP_LIST_CONTENT } from "#lib/internal/styles.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    sideOffset = 6,
    class: className,
    ...rest
  }: Props<typeof UiSelectContent> = $props();
</script>

<UiSelectContent
  {sideOffset}
  class={cn(POPUP_LIST_CONTENT, className)}
  {...rest}
/>
