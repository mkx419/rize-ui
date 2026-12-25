<!--
@demo
title: ドロップダウンメニュー
-->

<script lang="ts">
  import {
    Menu,
    MenuCheckboxItem,
    MenuContent,
    MenuGroup,
    MenuGroupLabel,
    MenuItem,
    MenuSeparator,
    MenuSub,
    MenuSubContent,
    MenuSubTrigger,
    MenuTrigger,
  } from "#lib/components/menu/index.ts";
  import { toast } from "#lib/components/toast/index.ts";

  let compact = $state(false);
</script>

<Menu onAction={(val) => toast.info(`操作「${val}」を実行しました`)}>
  <MenuTrigger variant="secondary">操作メニュー</MenuTrigger>
  <MenuContent>
    <MenuGroup>
      <MenuGroupLabel>ドキュメント操作</MenuGroupLabel>
      <MenuItem value="印刷プレビュー">印刷プレビュー</MenuItem>
      <MenuItem value="CSV エクスポート">CSV エクスポート</MenuItem>
    </MenuGroup>
    <MenuSeparator />
    <MenuSub>
      <MenuSubTrigger>共有</MenuSubTrigger>
      <MenuSubContent>
        <MenuItem value="リンクをコピー">リンクをコピー</MenuItem>
        <MenuItem value="メールで送信">メールで送信</MenuItem>
      </MenuSubContent>
    </MenuSub>
    <MenuSeparator />
    <MenuCheckboxItem value="compact" bind:checked={compact}>
      コンパクト表示
    </MenuCheckboxItem>
    <MenuSeparator />
    <MenuItem value="アーカイブ" color="danger">アーカイブへ移動</MenuItem>
  </MenuContent>
</Menu>
