<script lang="ts">
  import { Badge } from "#lib/components/badge/index.ts";
  import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
  } from "#lib/components/table/index.ts";

  const rows = [
    { id: "INV-001", title: "Pro プラン年間契約", team: "デザインチーム", status: "完了", color: "success" as const, amount: "¥12,000" },
    { id: "INV-002", title: "ストレージ追加オプション", team: "開発チーム", status: "処理中", color: "info" as const, amount: "¥3,200" },
    { id: "INV-003", title: "SSO セキュリティ拡張", team: "情報システム", status: "要確認", color: "warning" as const, amount: "¥8,000" },
    { id: "INV-004", title: "カスタムドメイン設定", team: "マーケティング", status: "失敗", color: "danger" as const, amount: "¥0" },
  ];
</script>

<div class="max-w-4xl">
  <Table>
    <TableCaption>最近の請求履歴一覧</TableCaption>
    <TableHeader>
      <TableRow>
        <TableHead>請求番号</TableHead>
        <TableHead>項目名</TableHead>
        <TableHead>担当チーム</TableHead>
        <TableHead>ステータス</TableHead>
        <TableHead class="text-end">金額</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {#each rows as row (row.id)}
        <TableRow>
          <TableCell class="font-mono text-caption">{row.id}</TableCell>
          <TableCell class="font-bold">{row.title}</TableCell>
          <TableCell>{row.team}</TableCell>
          <TableCell><Badge color={row.color}>{row.status}</Badge></TableCell>
          <TableCell class="text-end font-mono">{row.amount}</TableCell>
        </TableRow>
      {/each}
    </TableBody>
    <TableFooter>
      <TableRow>
        <TableCell colspan={4}>合計金額</TableCell>
        <TableCell class="text-end font-mono">¥23,200</TableCell>
      </TableRow>
    </TableFooter>
  </Table>
</div>
