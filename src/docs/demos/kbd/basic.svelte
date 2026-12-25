<!--
@demo
title: ショートカット表記
-->

<script lang="ts">
  import { Kbd } from "#lib/components/kbd/index.ts";
</script>

<div class="flex flex-col gap-3 text-ui text-neutral-fg">
  <div class="flex items-center gap-2">
    <span class="w-40 text-neutral-fg-muted">コマンドパレット</span>
    <span class="inline-flex items-center gap-1">
      <Kbd>Ctrl</Kbd>
      <span class="text-caption text-neutral-fg-muted">+</span>
      <Kbd>K</Kbd>
    </span>
  </div>
  <div class="flex items-center gap-2">
    <span class="w-40 text-neutral-fg-muted">保存</span>
    <span class="inline-flex items-center gap-1">
      <Kbd>⌘</Kbd>
      <Kbd>S</Kbd>
    </span>
  </div>
  <div class="flex items-center gap-2">
    <span class="w-40 text-neutral-fg-muted">閉じる</span>
    <Kbd>Esc</Kbd>
  </div>
</div>
