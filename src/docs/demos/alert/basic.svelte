<!--
@demo
title: セマンティックカラー一覧
-->

<script lang="ts">
  import { Alert, AlertDescription, AlertTitle } from "#lib/components/alert/index.ts";
</script>

<div class="flex flex-col gap-3">
  <Alert variant="outline" color="info">
    <AlertTitle>お知らせ</AlertTitle>
    <AlertDescription>システムメンテナンスを予定しています。</AlertDescription>
  </Alert>
  <Alert variant="outline" color="success">
    <AlertTitle>完了</AlertTitle>
    <AlertDescription>設定の変更が正常に保存されました。</AlertDescription>
  </Alert>
  <Alert variant="outline" color="warning">
    <AlertTitle>ご注意</AlertTitle>
    <AlertDescription>ストレージ容量の上限が近づいています。</AlertDescription>
  </Alert>
  <Alert variant="outline" color="danger">
    <AlertTitle>エラー</AlertTitle>
    <AlertDescription>入力内容に不備があります。確認のうえ再送信してください。</AlertDescription>
  </Alert>
</div>
