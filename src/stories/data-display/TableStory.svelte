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
    { id: "APP-001", title: "住民票の写し交付申請", dept: "市民課", status: "完了", color: "success" as const, fee: "¥300" },
    { id: "APP-002", title: "転出届オンライン提出", dept: "戸籍住民課", status: "審査中", color: "info" as const, fee: "¥0" },
    { id: "APP-003", title: "所得証明書の発行依頼", dept: "税務課", status: "要確認", color: "warning" as const, fee: "¥300" },
    { id: "APP-004", title: "法人設立ワンストップ", dept: "産業振興課", status: "差戻し", color: "danger" as const, fee: "¥0" },
  ];
</script>

<div class="max-w-4xl">
  <Table>
    <TableCaption>オンライン申請履歴一覧</TableCaption>
    <TableHeader>
      <TableRow>
        <TableHead>申請番号</TableHead>
        <TableHead>手続き名</TableHead>
        <TableHead>担当部署</TableHead>
        <TableHead>ステータス</TableHead>
        <TableHead class="text-end">手数料</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {#each rows as row (row.id)}
        <TableRow>
          <TableCell class="font-mono text-caption">{row.id}</TableCell>
          <TableCell class="font-bold">{row.title}</TableCell>
          <TableCell>{row.dept}</TableCell>
          <TableCell><Badge color={row.color}>{row.status}</Badge></TableCell>
          <TableCell class="text-end font-mono">{row.fee}</TableCell>
        </TableRow>
      {/each}
    </TableBody>
    <TableFooter>
      <TableRow>
        <TableCell colspan={4}>合計手数料</TableCell>
        <TableCell class="text-end font-mono">¥600</TableCell>
      </TableRow>
    </TableFooter>
  </Table>
</div>
