<!--
@component
`SelectGroupLabel` — ポップアップリストから値を選ぶアクセシブルなセレクト。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/select
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-select--basic
-->

<script lang="ts">
  import { SelectGroupLabel as UiSelectGroupLabel } from "@ui-sdk/svelte/select";

  import { POPUP_GROUP_LABEL } from "#lib/internal/styles.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    class: className,
    ...rest
  }: Props<typeof UiSelectGroupLabel> = $props();
</script>

<UiSelectGroupLabel class={cn(POPUP_GROUP_LABEL, className)} {...rest} />
