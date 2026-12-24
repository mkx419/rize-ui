<!--
@component
`FileInputItem` — ドラッグ＆ドロップ対応のドロップゾーンとファイル一覧を備えたファイル入力。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/file-input
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-fileinput--dropzone
-->

<script module lang="ts">
  const BASE_CLASS = "flex items-center gap-3 rounded-sm border border-neutral-border bg-neutral-bg-elevated px-3 py-2 text-ui text-neutral-fg";
</script>

<script lang="ts">
  import FileIcon from "@lucide/svelte/icons/file";
  import X from "@lucide/svelte/icons/x";
  import {
    FileInputItem as UiFileInputItem,
    FileInputItemRemove as UiFileInputItemRemove,
    formatFileSize,
  } from "@ui-sdk/svelte/file-input";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiFileInputItem> = $props();
</script>

<UiFileInputItem class={cn(BASE_CLASS, className)} {...rest}>
  {#snippet children(state)}
    {#if userChildren}
      {@render userChildren(state)}
    {:else}
      <FileIcon aria-hidden="true" class="size-4 shrink-0 text-neutral-fg-muted" />
      <span class="min-w-0 flex-1 truncate font-medium">{state.file.name}</span>
      <span class="shrink-0 font-mono text-caption text-neutral-fg-muted">
        {formatFileSize(state.file.size)}
      </span>
      <UiFileInputItemRemove
        aria-label={`${state.file.name} を削除`}
        class="inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-xs text-neutral-fg-muted transition-colors hover:bg-neutral-bg-subtle hover:text-neutral-fg"
      >
        <X aria-hidden="true" class="size-3.5" />
      </UiFileInputItemRemove>
    {/if}
  {/snippet}
</UiFileInputItem>
