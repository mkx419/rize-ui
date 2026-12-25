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
      <CardTitle>ワークスペースのプラン変更</CardTitle>
      <CardDescription>チーム規模に合わせていつでもプランを切り替えられます。</CardDescription>
    </CardHeader>
    <CardContent>
      <p class="text-ui text-neutral-fg-muted">
        変更内容は次回請求日から適用され、現在のプロジェクトデータやメンバー権限はそのまま引き継がれます。
      </p>
    </CardContent>
    <CardFooter>
      <Button variant="secondary" size="sm">詳細を見る</Button>
      <Button variant="primary" size="sm">プランを変更</Button>
    </CardFooter>
  </Card>
</div>
