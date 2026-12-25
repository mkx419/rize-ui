<!--
@demo
title: 基本の使い方
-->

<script lang="ts">
  import { Label } from "#lib/components/label/index.ts";
  import {
    NumberInput,
    NumberInputControl,
    NumberInputDecrement,
    NumberInputGroup,
    NumberInputIncrement,
  } from "#lib/components/number-input/index.ts";

  let value = $state<number | null>(2);
</script>

<div class="flex flex-col items-start gap-2">
  <Label for="demo-number-input">数量</Label>
  <NumberInput min={1} max={20} bind:value>
    <NumberInputGroup>
      <NumberInputDecrement />
      <NumberInputControl id="demo-number-input" />
      <NumberInputIncrement />
    </NumberInputGroup>
  </NumberInput>
  <p class="font-mono text-caption text-neutral-fg-muted">現在値: {value ?? "未入力"}</p>
</div>
