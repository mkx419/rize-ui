<!--
@demo
title: 基本（1 刻み）
description: 矢印キーでもスコアを切り替えられます。
order: 1
-->

<script lang="ts">
  import { Rating } from "#lib/components/rating/index.ts";

  let value = $state<number | null>(3);
</script>

<div class="flex flex-col items-start gap-2">
  <Rating aria-label="サービス満足度" max={5} bind:value />
  <p class="font-mono text-caption text-neutral-fg-muted">
    評価: {value ?? 0} / 5
  </p>
</div>
