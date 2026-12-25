<!--
@demo
title: 基本の使い方
-->

<script lang="ts">
  import { Listbox, ListboxItem } from "#lib/components/listbox/index.ts";

  let value = $state<string | null>("email");
</script>

<div class="flex max-w-xs flex-col gap-2">
  <Listbox aria-label="優先通知方法" bind:value>
    <ListboxItem value="email">メール通知</ListboxItem>
    <ListboxItem value="push">プッシュ通知</ListboxItem>
    <ListboxItem value="sms">SMS 通知</ListboxItem>
    <ListboxItem value="slack" disabled>Slack 通知（準備中）</ListboxItem>
  </Listbox>
  <p class="text-caption text-neutral-fg-muted">選択中: {value ?? "なし"}</p>
</div>
