<!--
@demo
title: 基本の使い方
-->

<script lang="ts">
  import { Label } from "#lib/components/label/index.ts";
  import { Radio, RadioGroup } from "#lib/components/radio/index.ts";

  let value = $state<string | null>("email");
</script>

<div class="flex flex-col gap-3">
  <RadioGroup aria-label="希望連絡方法" bind:value>
    <Label><Radio value="email" />メール</Label>
    <Label><Radio value="phone" />電話</Label>
    <Label><Radio value="chat" />チャット</Label>
  </RadioGroup>
  <p class="text-caption text-neutral-fg-muted">選択中: {value ?? "未選択"}</p>
</div>
