<!--
@demo
title: サイドドロワー
-->

<script lang="ts">
  import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
  } from "#lib/components/drawer/index.ts";
  import { Field, FieldLabel } from "#lib/components/field/index.ts";
  import { Input } from "#lib/components/input/index.ts";
</script>

<Drawer side="right">
  <DrawerTrigger variant="secondary">ドロワーを開く</DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>絞り込み条件</DrawerTitle>
      <DrawerDescription>一覧の表示条件を設定します。</DrawerDescription>
    </DrawerHeader>
    <Field>
      <FieldLabel>キーワード検索</FieldLabel>
      <Input placeholder="ID・プロジェクト名" />
    </Field>
    <DrawerFooter>
      <DrawerClose variant="secondary">閉じる</DrawerClose>
      <DrawerClose variant="primary">条件を適用</DrawerClose>
    </DrawerFooter>
  </DrawerContent>
</Drawer>
