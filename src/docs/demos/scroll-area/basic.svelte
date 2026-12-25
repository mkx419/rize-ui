<!--
@demo
title: 縦スクロール領域
-->

<script lang="ts">
  import {
    ScrollArea,
    ScrollAreaContent,
    ScrollAreaScrollbar,
    ScrollAreaViewport,
  } from "#lib/components/scroll-area/index.ts";
  import { Separator } from "#lib/components/separator/index.ts";

  const items = Array.from({ length: 20 }, (_, i) => `v1.${i}.0 — 更新履歴エントリ`);
</script>

<ScrollArea class="h-60 w-72 rounded-sm border border-neutral-border bg-neutral-bg-elevated">
  <ScrollAreaViewport class="p-4">
    <ScrollAreaContent>
      <h4 class="mb-3 text-ui font-bold text-neutral-fg">リリース一覧</h4>
      {#each items as item, i (item)}
        <div class="py-1.5 text-ui text-neutral-fg">{item}</div>
        {#if i < items.length - 1}
          <Separator />
        {/if}
      {/each}
    </ScrollAreaContent>
  </ScrollAreaViewport>
  <ScrollAreaScrollbar orientation="vertical" />
</ScrollArea>
