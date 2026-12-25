<!--
@demo
title: 基本の使い方
description: キーボード入力とカレンダー選択の両方に対応します。
-->

<script lang="ts">
  import {
    DatePicker,
    type DatePickerValue,
  } from "#lib/components/date-picker/index.ts";

  let value = $state<DatePickerValue>(null);
</script>

<div class="flex flex-col items-start gap-2">
  <DatePicker inputLabel="予約日" showHint bind:value />
  <p class="font-mono text-caption text-neutral-fg-muted">
    選択値: {value ? JSON.stringify(value) : "未選択"}
  </p>
</div>
