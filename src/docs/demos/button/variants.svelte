<!--
@demo
title: バリアント
description: 画面内の主要アクションは Primary を 1 つに絞り、補助操作には Secondary / Ghost を使います。
order: 1
-->

<script lang="ts">
  import { Button } from "#lib/components/button/index.ts";
</script>

<div class="flex flex-wrap items-center gap-2">
  <Button variant="primary">Primary</Button>
  <Button variant="secondary">Secondary</Button>
  <Button variant="ghost">Ghost</Button>
  <Button variant="danger">Danger</Button>
  <Button variant="danger-outline">Danger Outline</Button>
  <Button variant="primary" disabled>無効状態</Button>
</div>
