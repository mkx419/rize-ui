<script lang="ts">
  import {
    AlertDialog,
    AlertDialogClose,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
  } from "#lib/components/alert-dialog/index.ts";
  import { toast } from "#lib/components/toast/index.ts";
</script>

<AlertDialog>
  <AlertDialogTrigger variant="outline" color="danger">下書きを削除</AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>下書きを削除しますか？</AlertDialogTitle>
      <AlertDialogDescription>
        削除した下書きデータは復元できません。よろしければ「完全に削除」を選択してください。
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogClose variant="outline">編集に戻る</AlertDialogClose>
      <AlertDialogClose
        variant="solid"
        color="danger"
        value="confirm"
        onclick={() => toast.warning("下書きを削除しました")}
      >
        完全に削除
      </AlertDialogClose>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
