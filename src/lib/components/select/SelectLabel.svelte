<!--
@component
`SelectLabel` — ポップアップリストから値を選ぶアクセシブルなセレクト。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/select
- Docs: https://mkx419.github.io/rize-ui/components/select/
-->

<script module lang="ts">
  import { FIELD_LABEL_BLOCK } from "#lib/internal/styles.js";

  const BASE_CLASS = FIELD_LABEL_BLOCK;
</script>

<script lang="ts">
  import { SelectLabel as UiSelectLabel } from "@ui-sdk/svelte/select";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiSelectLabel> = $props();
</script>

<UiSelectLabel class={cn(BASE_CLASS, className)} {...rest} />
