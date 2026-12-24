<!--
@component
`SelectGroup` — ポップアップリストから値を選ぶアクセシブルなセレクト。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/select
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-select--basic
-->

<script module lang="ts">
  const BASE_CLASS = "flex flex-col gap-1 py-0.5";
</script>

<script lang="ts">
  import { SelectGroup as UiSelectGroup } from "@ui-sdk/svelte/select";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiSelectGroup> = $props();
</script>

<UiSelectGroup class={cn(BASE_CLASS, className)} {...rest} />
