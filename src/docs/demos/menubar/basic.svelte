<!--
@demo
title: アプリケーションメニュー
-->

<script lang="ts">
  import {
    Menu,
    MenuContent,
    MenuItem,
    MenuSeparator,
    MenuTrigger,
  } from "#lib/components/menu/index.ts";
  import { Menubar } from "#lib/components/menubar/index.ts";

  let lastAction = $state("メニューから操作を選んでください");
</script>

<div class="flex flex-col items-start gap-3">
  <Menubar aria-label="アプリケーションメニュー">
    <Menu>
      <MenuTrigger variant="ghost" size="sm">ファイル</MenuTrigger>
      <MenuContent>
        <MenuItem onSelect={() => (lastAction = "新規作成")}>新規作成</MenuItem>
        <MenuItem onSelect={() => (lastAction = "開く")}>開く…</MenuItem>
        <MenuSeparator />
        <MenuItem onSelect={() => (lastAction = "PDF 書き出し")}>PDF 書き出し</MenuItem>
      </MenuContent>
    </Menu>
    <Menu>
      <MenuTrigger variant="ghost" size="sm">編集</MenuTrigger>
      <MenuContent>
        <MenuItem onSelect={() => (lastAction = "元に戻す")}>元に戻す</MenuItem>
        <MenuItem onSelect={() => (lastAction = "やり直す")}>やり直す</MenuItem>
      </MenuContent>
    </Menu>
  </Menubar>
  <p class="text-caption text-neutral-fg-muted">選択: {lastAction}</p>
</div>
