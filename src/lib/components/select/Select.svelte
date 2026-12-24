<!--
@component
`Select` — ポップアップリストから値を選ぶアクセシブルなセレクト。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/select
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-select--basic
-->

<script lang="ts">
  import { Select as UiSelect } from "@ui-sdk/svelte/select";

  import type { Props } from "#lib/types.js";

  let {
    value = $bindable(),
    open = $bindable(),
    ...rest
  }: Props<typeof UiSelect> = $props();
</script>

<UiSelect bind:value bind:open {...rest} />
