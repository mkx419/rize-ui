<!--
@demo
title: 単体トグル
order: 1
-->

<script lang="ts">
  import { Toggle } from "#lib/components/toggle/index.ts";

  let pressed = $state(false);
</script>

<div class="flex items-center gap-3">
  <Toggle variant="outline" bind:pressed>ピン留め</Toggle>
  <span class="text-caption text-neutral-fg-muted">状態: {pressed ? "ON" : "OFF"}</span>
</div>
