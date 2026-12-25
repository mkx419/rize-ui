<!--
@demo
title: ステータス表現
description: 一覧テーブルなど密度が高い画面では dot バリアントを使うと視覚ノイズを抑えられます。
-->

<script lang="ts">
  import { Badge } from "#lib/components/badge/index.ts";
</script>

<div class="flex flex-col gap-3">
  <div class="flex flex-wrap items-center gap-2">
    <Badge variant="dot" color="neutral">下書き</Badge>
    <Badge variant="dot" color="primary">公開中</Badge>
    <Badge variant="dot" color="info">進行中</Badge>
    <Badge variant="dot" color="success">完了</Badge>
    <Badge variant="dot" color="warning">要確認</Badge>
    <Badge variant="dot" color="danger">エラー</Badge>
  </div>
  <div class="flex flex-wrap items-center gap-2">
    <Badge variant="subtle" color="success">完了</Badge>
    <Badge variant="solid" color="primary">公開中</Badge>
    <Badge variant="outline" color="danger">エラー</Badge>
  </div>
</div>
