<!--
@component
`FieldSet` — ラベル・補足文・エラー表示をフォーム入力へ関連付けるフィールド。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/field
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-field--default
-->

<script module lang="ts">
  const BASE_CLASS = "flex flex-col gap-4 border-0 p-0 data-disabled:text-neutral-fg-disabled";
</script>

<script lang="ts">
  import { FieldSet as UiFieldSet } from "@ui-sdk/svelte/field";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiFieldSet> = $props();
</script>

<UiFieldSet class={cn(BASE_CLASS, className)} {...rest} />
