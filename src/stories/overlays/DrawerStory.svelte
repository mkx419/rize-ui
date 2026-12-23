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

  interface Props {
    side?: "right" | "left" | "bottom" | "top";
  }

  let { side = "right" }: Props = $props();
</script>

<Drawer {side}>
  <DrawerTrigger variant="outline">ドロワーを開く ({side})</DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>絞り込み条件</DrawerTitle>
      <DrawerDescription>一覧の表示条件を設定します。</DrawerDescription>
    </DrawerHeader>
    <Field>
      <FieldLabel>キーワード検索</FieldLabel>
      <Input placeholder="申請番号・手続き名" />
    </Field>
    <DrawerFooter>
      <DrawerClose variant="outline">閉じる</DrawerClose>
      <DrawerClose variant="solid" color="primary">条件を適用</DrawerClose>
    </DrawerFooter>
  </DrawerContent>
</Drawer>
