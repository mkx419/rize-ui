<!--
@demo
title: 基本のグループ
order: 1
-->

<script lang="ts">
  import Copy from "@lucide/svelte/icons/copy";
  import Pencil from "@lucide/svelte/icons/pencil";
  import Trash2 from "@lucide/svelte/icons/trash-2";

  import { Button, ButtonGroup } from "#lib/components/button/index.ts";
</script>

<div class="flex flex-col items-start gap-4">
  <ButtonGroup aria-label="表示期間">
    <Button variant="secondary">日</Button>
    <Button variant="secondary">週</Button>
    <Button variant="secondary">月</Button>
    <Button variant="secondary" disabled>年</Button>
  </ButtonGroup>

  <ButtonGroup aria-label="ドキュメント操作">
    <Button variant="secondary" size="sm">
      <Pencil aria-hidden="true" class="size-3.5" />
      編集
    </Button>
    <Button variant="secondary" size="sm">
      <Copy aria-hidden="true" class="size-3.5" />
      複製
    </Button>
    <Button variant="danger-outline" size="sm">
      <Trash2 aria-hidden="true" class="size-3.5" />
      削除
    </Button>
  </ButtonGroup>
</div>
