<!--
@demo
title: 基本の使い方
-->

<script lang="ts">
  import { DateInput } from "#lib/components/date-input/index.ts";
  import { Label } from "#lib/components/label/index.ts";

  let value = $state<string | null>("2026-04-01");
</script>

<div class="flex flex-col items-start gap-2">
  <Label for="demo-date-input">公開予定日</Label>
  <DateInput id="demo-date-input" aria-label="公開予定日" bind:value />
  <p class="font-mono text-caption text-neutral-fg-muted">値: {value ?? "未入力"}</p>
</div>
