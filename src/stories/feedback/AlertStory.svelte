<script lang="ts">
  import {
    Alert,
    AlertDescription,
    AlertTitle,
  } from "#lib/components/alert/index.ts";

  interface Props {
    mode?: "playground" | "all";
    variant?: "outline" | "subtle";
    color?: "neutral" | "info" | "success" | "warning" | "danger";
    title?: string;
    description?: string;
  }

  let {
    mode = "playground",
    variant = "outline",
    color = "info",
    title = "システムメンテナンスのお知らせ",
    description = "12月28日（日）2:00〜5:00 の間、オンライン申請を一時停止します。",
  }: Props = $props();
</script>

<div class="flex max-w-2xl flex-col gap-3">
  {#if mode === "all"}
    <Alert {variant} color="neutral">
      <AlertTitle>補足情報 (neutral)</AlertTitle>
      <AlertDescription>一般的な案内メッセージを表示します。</AlertDescription>
    </Alert>
    <Alert {variant} color="info">
      <AlertTitle>お知らせ (info)</AlertTitle>
      <AlertDescription>システムメンテナンスを予定しています。</AlertDescription>
    </Alert>
    <Alert {variant} color="success">
      <AlertTitle>完了 (success)</AlertTitle>
      <AlertDescription>電子署名の検証が正常に完了しました。</AlertDescription>
    </Alert>
    <Alert {variant} color="warning">
      <AlertTitle>ご注意 (warning)</AlertTitle>
      <AlertDescription>添付書類の提出期限が近づいています。</AlertDescription>
    </Alert>
    <Alert {variant} color="danger">
      <AlertTitle>エラー (danger)</AlertTitle>
      <AlertDescription>入力内容に不備があります。確認のうえ再送信してください。</AlertDescription>
    </Alert>
  {:else}
    <Alert {variant} {color}>
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription>{description}</AlertDescription>
    </Alert>
  {/if}
</div>
