<!--
@demo
title: 基本の使い方
-->

<script lang="ts">
  import { Label } from "#lib/components/label/index.ts";
  import { Switch } from "#lib/components/switch/index.ts";

  let checked = $state(true);
</script>

<div class="flex flex-col gap-3">
  <Label>
    <Switch bind:checked />
    自動一時保存を有効にする
  </Label>
  <p class="text-caption text-neutral-fg-muted">状態: {checked ? "ON" : "OFF"}</p>
</div>
