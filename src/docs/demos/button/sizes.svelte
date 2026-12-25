<!--
@demo
title: サイズとアイコンボタン
description: アイコンのみのボタンには必ず aria-label でアクセシブル名を付与してください。
order: 2
-->

<script lang="ts">
  import Plus from "@lucide/svelte/icons/plus";
  import Settings from "@lucide/svelte/icons/settings";
  import Trash2 from "@lucide/svelte/icons/trash-2";

  import { Button } from "#lib/components/button/index.ts";
</script>

<div class="flex flex-col gap-4">
  <div class="flex flex-wrap items-center gap-2">
    <Button variant="primary" size="lg">作成する (lg)</Button>
    <Button variant="primary" size="md">保存する (md)</Button>
    <Button variant="primary" size="sm">実行 (sm)</Button>
    <Button variant="secondary" size="xs">コピー (xs)</Button>
  </div>
  <div class="flex flex-wrap items-center gap-2">
    <Button variant="primary" size="icon-lg" aria-label="新規作成 (大)">
      <Plus aria-hidden="true" class="size-5" />
    </Button>
    <Button variant="secondary" size="icon" aria-label="設定">
      <Settings aria-hidden="true" class="size-4" />
    </Button>
    <Button variant="ghost" size="icon-sm" aria-label="設定 (小)">
      <Settings aria-hidden="true" class="size-3.5" />
    </Button>
    <Button variant="danger-outline" size="icon-xs" aria-label="削除">
      <Trash2 aria-hidden="true" class="size-3.5" />
    </Button>
  </div>
</div>
