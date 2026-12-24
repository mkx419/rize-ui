<!--
@component
`FileInputDropzone` — ドラッグ＆ドロップ対応のドロップゾーンとファイル一覧を備えたファイル入力。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/file-input
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-fileinput--dropzone
-->

<script module lang="ts">
  const BASE_CLASS = "flex flex-col items-center justify-center gap-2 rounded-sm border border-dashed border-neutral-border-strong bg-neutral-bg-subtle/40 px-6 py-8 text-center text-ui text-neutral-fg transition-colors data-dragging:border-primary-solid data-dragging:bg-primary-bg data-invalid:border-danger-border data-invalid:bg-danger-bg data-disabled:pointer-events-none data-disabled:border-dashed data-disabled:border-neutral-fg-disabled data-disabled:bg-neutral-bg-subtle data-disabled:[background-image:var(--pattern-hatch-soft)] data-disabled:font-normal data-disabled:text-neutral-fg-disabled";
</script>

<script lang="ts">
  import { FileInputDropzone as UiFileInputDropzone } from "@ui-sdk/svelte/file-input";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiFileInputDropzone> = $props();
</script>

<UiFileInputDropzone class={cn(BASE_CLASS, className)} {...rest} />
