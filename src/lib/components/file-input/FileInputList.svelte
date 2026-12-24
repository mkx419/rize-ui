<!--
@component
`FileInputList` — ドラッグ＆ドロップ対応のドロップゾーンとファイル一覧を備えたファイル入力。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/file-input
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-fileinput--dropzone
-->

<script module lang="ts">
  const BASE_CLASS = "flex flex-col gap-2";
</script>

<script lang="ts">
  import { FileInputList as UiFileInputList } from "@ui-sdk/svelte/file-input";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiFileInputList> = $props();
</script>

<UiFileInputList class={cn(BASE_CLASS, className)} {...rest} />
