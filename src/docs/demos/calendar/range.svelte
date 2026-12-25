<!--
@demo
title: 範囲選択（mode="range"）
order: 2
-->

<script lang="ts">
  import { Calendar, type CalendarValue } from "#lib/components/calendar/index.ts";

  let value = $state<CalendarValue>(null);
</script>

<div class="flex flex-col items-start gap-3">
  <Calendar aria-label="期間選択カレンダー" mode="range" bind:value />
  <p class="font-mono text-caption text-neutral-fg-muted">
    選択範囲: {value ? JSON.stringify(value) : "未選択"}
  </p>
</div>
