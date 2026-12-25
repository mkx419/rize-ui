<!--
@demo
title: 0.5 刻み（半星評価）
description: step={0.5} を指定すると、各星の左半分・右半分が個別のラジオとして選択できます。
order: 2
-->

<script lang="ts">
  import { Rating } from "#lib/components/rating/index.ts";

  let value = $state<number | null>(3.5);
</script>

<div class="flex flex-col items-start gap-2">
  <Rating aria-label="サービス満足度" max={5} size="lg" step={0.5} bind:value />
  <p class="font-mono text-caption text-neutral-fg-muted">
    評価: {value ?? 0} / 5
  </p>
</div>
