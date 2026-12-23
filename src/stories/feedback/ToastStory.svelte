<script lang="ts">
  import { Button } from "#lib/components/button/index.ts";
  import { toast } from "#lib/components/toast/index.ts";

  function triggerPromise() {
    toast.promise(
      new Promise<void>((resolve) => setTimeout(resolve, 1500)),
      {
        loading: "ファイルを送信しています...",
        success: "ファイルの送信が完了しました",
        error: "送信に失敗しました",
      },
    );
  }
</script>

<div class="flex flex-wrap gap-2">
  <Button
    variant="outline"
    onclick={() =>
      toast("イベントを作成しました", {
        description: "2026年12月28日 10:00",
      })}
  >
    標準
  </Button>
  <Button
    variant="subtle"
    color="primary"
    onclick={() =>
      toast.info("お知らせ", {
        description: "新しいバージョンが利用可能です。",
      })}
  >
    お知らせ
  </Button>
  <Button
    variant="subtle"
    color="neutral"
    onclick={() =>
      toast.success("保存しました", {
        description: "設定変更を反映しました。",
        action: {
          label: "元に戻す",
          onAction: () => toast("変更を元に戻しました"),
        },
      })}
  >
    完了 + アクション
  </Button>
  <Button
    variant="outline"
    onclick={() =>
      toast.warning("容量の上限に近づいています", {
        description: "不要なファイルを整理してください。",
      })}
  >
    警告
  </Button>
  <Button
    variant="subtle"
    color="danger"
    onclick={() =>
      toast.error("送信に失敗しました", {
        description: "ネットワーク接続を確認してください。",
      })}
  >
    エラー
  </Button>
  <Button variant="solid" color="primary" onclick={triggerPromise}>
    非同期処理（読み込み→完了）
  </Button>
</div>
