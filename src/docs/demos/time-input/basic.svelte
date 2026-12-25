<!--
@demo
title: 基本の使い方
-->

<script lang="ts">
  import { Label } from "#lib/components/label/index.ts";
  import { TimeInput } from "#lib/components/time-input/index.ts";

  let value = $state<string | null>("14:30");
</script>

<div class="flex flex-col items-start gap-2">
  <Label for="demo-time-input">開始時刻</Label>
  <TimeInput id="demo-time-input" aria-label="開始時刻" bind:value />
  <p class="font-mono text-caption text-neutral-fg-muted">値: {value ?? "未入力"}</p>
</div>
