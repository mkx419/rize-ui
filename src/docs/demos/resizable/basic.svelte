<!--
@demo
title: 水平分割パネル
-->

<script lang="ts">
  import {
    Resizable,
    ResizableHandle,
    ResizablePanel,
  } from "#lib/components/resizable/index.ts";
</script>

<div class="h-56 overflow-hidden rounded-sm border border-neutral-border bg-neutral-bg-elevated">
  <Resizable>
    <ResizablePanel defaultSize={40} minSize={20}>
      <div class="flex size-full items-center justify-center p-4">
        <span class="text-ui font-bold text-neutral-fg">サイドパネル</span>
      </div>
    </ResizablePanel>
    <ResizableHandle aria-label="パネルサイズを変更" withHandle />
    <ResizablePanel defaultSize={60} minSize={25}>
      <div class="flex size-full items-center justify-center bg-neutral-bg-subtle p-4">
        <span class="text-ui text-neutral-fg-muted">メインコンテンツ領域</span>
      </div>
    </ResizablePanel>
  </Resizable>
</div>
