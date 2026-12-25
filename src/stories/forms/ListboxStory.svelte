<script lang="ts">
  import {
    Listbox,
    ListboxGroup,
    ListboxGroupLabel,
    ListboxItem,
    ListboxSeparator,
  } from "#lib/components/listbox/index.ts";

  interface Props {
    multiple?: boolean;
    disabled?: boolean;
  }

  let { multiple = false, disabled = false }: Props = $props();
  let singleValue = $state<string | null>("email");
  let multiValue = $state<string[]>(["email", "push"]);
</script>

<div class="flex max-w-xs flex-col gap-2">
  {#if multiple}
    <Listbox
      aria-label="通知チャンネル"
      multiple
      bind:value={multiValue}
      {disabled}
    >
      <ListboxGroup>
        <ListboxGroupLabel>オンライン通知</ListboxGroupLabel>
        <ListboxItem value="email">メール通知</ListboxItem>
        <ListboxItem value="push">プッシュ通知</ListboxItem>
        <ListboxItem value="sms">SMS 通知</ListboxItem>
      </ListboxGroup>
      <ListboxSeparator />
      <ListboxGroup>
        <ListboxGroupLabel>チャット連携</ListboxGroupLabel>
        <ListboxItem value="slack">Slack 通知</ListboxItem>
      </ListboxGroup>
    </Listbox>
    <p class="text-caption text-neutral-fg-muted">
      選択中: {multiValue.join(", ") || "なし"}
    </p>
  {:else}
    <Listbox aria-label="優先通知方法" bind:value={singleValue} {disabled}>
      <ListboxItem value="email">メール通知</ListboxItem>
      <ListboxItem value="push">プッシュ通知</ListboxItem>
      <ListboxItem value="sms">SMS 通知</ListboxItem>
      <ListboxItem value="slack" disabled>Slack 通知（準備中）</ListboxItem>
    </Listbox>
    <p class="text-caption text-neutral-fg-muted">
      選択中: {singleValue ?? "なし"}
    </p>
  {/if}
</div>
