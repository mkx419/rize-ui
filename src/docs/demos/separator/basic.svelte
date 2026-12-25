<!--
@demo
title: 水平・垂直区切り線
-->

<script lang="ts">
  import { Separator } from "#lib/components/separator/index.ts";
</script>

<div class="flex max-w-md flex-col gap-6">
  <div class="flex flex-col gap-3">
    <p class="text-ui font-bold">水平区切り線</p>
    <p class="text-ui text-neutral-fg-muted">セクション 1 の説明文です。</p>
    <Separator />
    <p class="text-ui text-neutral-fg-muted">セクション 2 の説明文です。</p>
  </div>

  <div class="flex items-center gap-4 text-ui">
    <span>ホーム</span>
    <Separator orientation="vertical" />
    <span>利用規約</span>
    <Separator orientation="vertical" />
    <span>プライバシーポリシー</span>
  </div>
</div>
