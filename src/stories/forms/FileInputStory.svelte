<script lang="ts">
  import Upload from "@lucide/svelte/icons/upload";

  import {
    FileInput,
    FileInputDropzone,
    FileInputItem,
    FileInputList,
    FileInputTrigger,
  } from "#lib/components/file-input/index.ts";

  interface Props {
    multiple?: boolean;
    disabled?: boolean;
  }

  let { multiple = true, disabled = false }: Props = $props();
  let files = $state<File[]>([]);
</script>

<div class="max-w-md">
  <FileInput
    aria-label="添付ファイルのアップロード"
    accept="image/*,.pdf"
    {multiple}
    {disabled}
    bind:value={files}
  >
    <FileInputDropzone>
      <Upload aria-hidden="true" class="size-6 text-neutral-fg-muted" />
      <p class="text-ui font-medium text-neutral-fg">
        ファイルをここにドロップ
      </p>
      <p class="text-caption text-neutral-fg-muted">
        PDF / PNG / JPG 形式（最大 10MB）
      </p>
      <FileInputTrigger>ファイルを選択</FileInputTrigger>
    </FileInputDropzone>
    {#if files.length > 0}
      <FileInputList>
        {#each files as file, index (file.name + file.size)}
          <FileInputItem {file} {index} />
        {/each}
      </FileInputList>
    {/if}
  </FileInput>
</div>
