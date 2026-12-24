<!--
@component
`SelectValue` — ポップアップリストから値を選ぶアクセシブルなセレクト。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/select
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-select--basic
-->

<script module lang="ts">
  const BASE_CLASS = "block truncate data-placeholder:text-neutral-fg-muted";
</script>

<script lang="ts">
  import { SelectValue as UiSelectValue } from "@ui-sdk/svelte/select";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiSelectValue> = $props();
</script>

<UiSelectValue class={cn(BASE_CLASS, className)} {...rest} />
