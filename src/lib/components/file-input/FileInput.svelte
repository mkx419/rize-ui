<!--
@component
`FileInput` — ドラッグ＆ドロップ対応のドロップゾーンとファイル一覧を備えたファイル入力。

- Category: Forms
- UI SDK: https://ui-sdk.dev/docs/svelte/components/file-input
- Docs: https://mkx419.github.io/rize-ui/components/file-input/
-->

<script module lang="ts">
  const BASE_CLASS = "flex w-full flex-col gap-3";
</script>

<script lang="ts">
  import { FileInput as UiFileInput } from "@ui-sdk/svelte/file-input";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    value = $bindable(),
    class: className,
    ...rest
  }: Props<typeof UiFileInput> = $props();
</script>

<UiFileInput bind:value class={cn(BASE_CLASS, className)} {...rest} />
