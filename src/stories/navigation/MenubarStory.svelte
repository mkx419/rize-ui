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
      <MenuTrigger
        class="inline-flex h-8 cursor-pointer items-center rounded-xs px-3 text-ui font-medium text-neutral-fg transition-colors hover:bg-neutral-bg-subtle data-open:bg-neutral-bg-subtle"
      >
        ファイル
      </MenuTrigger>
      <MenuContent>
        <MenuItem onSelect={() => (lastAction = "新規作成")}>新規作成</MenuItem>
        <MenuItem onSelect={() => (lastAction = "開く")}>開く…</MenuItem>
        <MenuSeparator />
        <MenuItem onSelect={() => (lastAction = "PDFとして書き出し")}>
          PDFとして書き出し
        </MenuItem>
      </MenuContent>
    </Menu>

    <Menu>
      <MenuTrigger
        class="inline-flex h-8 cursor-pointer items-center rounded-xs px-3 text-ui font-medium text-neutral-fg transition-colors hover:bg-neutral-bg-subtle data-open:bg-neutral-bg-subtle"
      >
        編集
      </MenuTrigger>
      <MenuContent>
        <MenuItem onSelect={() => (lastAction = "元に戻す")}>元に戻す</MenuItem>
        <MenuItem onSelect={() => (lastAction = "やり直す")}>やり直す</MenuItem>
        <MenuSeparator />
        <MenuItem onSelect={() => (lastAction = "検索と置換")}>検索と置換</MenuItem>
      </MenuContent>
    </Menu>

    <Menu>
      <MenuTrigger
        class="inline-flex h-8 cursor-pointer items-center rounded-xs px-3 text-ui font-medium text-neutral-fg transition-colors hover:bg-neutral-bg-subtle data-open:bg-neutral-bg-subtle"
      >
        表示
      </MenuTrigger>
      <MenuContent>
        <MenuItem onSelect={() => (lastAction = "拡大")}>拡大</MenuItem>
        <MenuItem onSelect={() => (lastAction = "縮小")}>縮小</MenuItem>
        <MenuItem onSelect={() => (lastAction = "リセット")}>
          ズームをリセット
        </MenuItem>
      </MenuContent>
    </Menu>
  </Menubar>
  <p class="text-caption text-neutral-fg-muted">選択: {lastAction}</p>
</div>
