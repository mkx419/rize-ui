<script lang="ts">
  import { Button } from "#lib/components/button/index.ts";
  import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
  } from "#lib/components/card/index.ts";

  interface Props {
    elevation?: "flat" | "sm" | "md";
  }

  let { elevation = "flat" }: Props = $props();
</script>

<div class="max-w-md">
  <Card {elevation}>
    <CardHeader>
      <CardTitle>電子証明書の更新手続き</CardTitle>
      <CardDescription>有効期限の 3 か月前からオンライン予約が可能です。</CardDescription>
    </CardHeader>
    <CardContent>
      <p class="text-ui text-neutral-fg-muted">
        マイナンバーカード本体および暗証番号をご準備のうえ、手続きを開始してください。
      </p>
    </CardContent>
    <CardFooter>
      <Button variant="outline" size="sm">詳細を見る</Button>
      <Button variant="solid" color="primary" size="sm">手続きを開始</Button>
    </CardFooter>
  </Card>
</div>
