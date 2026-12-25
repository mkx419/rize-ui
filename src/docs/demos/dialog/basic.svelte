<!--
@demo
title: 基本のモーダル
-->

<script lang="ts">
  import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
  } from "#lib/components/dialog/index.ts";
  import { Field, FieldLabel } from "#lib/components/field/index.ts";
  import { Input } from "#lib/components/input/index.ts";
</script>

<Dialog>
  <DialogTrigger variant="primary">モーダルを開く</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>プロジェクト設定の編集</DialogTitle>
      <DialogDescription>
        プロジェクトの既定オプションを変更できます。変更はすぐに反映されます。
      </DialogDescription>
    </DialogHeader>
    <Field>
      <FieldLabel>プロジェクトメモ</FieldLabel>
      <Input defaultValue="次期リリース対象" />
    </Field>
    <DialogFooter>
      <DialogClose variant="secondary">キャンセル</DialogClose>
      <DialogClose variant="primary">変更を保存</DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>
