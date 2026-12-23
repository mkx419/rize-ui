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

  interface Props {
    showClose?: boolean;
  }

  let { showClose = true }: Props = $props();
</script>

<Dialog>
  <DialogTrigger variant="solid" color="primary">モーダルを開く</DialogTrigger>
  <DialogContent {showClose}>
    <DialogHeader>
      <DialogTitle>申請設定の編集</DialogTitle>
      <DialogDescription>
        申請時の既定オプションを変更できます。変更はすぐに反映されます。
      </DialogDescription>
    </DialogHeader>
    <Field>
      <FieldLabel>担当者メモ</FieldLabel>
      <Input defaultValue="優先対応案件" />
    </Field>
    <DialogFooter>
      <DialogClose variant="outline">キャンセル</DialogClose>
      <DialogClose variant="solid" color="primary">変更を保存</DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>
