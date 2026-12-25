<script lang="ts">
  import {
    Button,
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
  } from "#lib/index.ts";
  import tokens from "../../docs/generated/tokens.json";

  const scaleSample = "新しいプロダクトを、もっと速く届ける。";
  const weightSample = "アクセシブルで一貫した UI を構築するためのタイプスケール。";

  const tabularRows = [
    { id: "INV-2026-001", date: "2026/04/01", amount: "¥12,800" },
    { id: "INV-2026-019", date: "2026/11/18", amount: "¥1,050,000" },
    { id: "INV-2026-104", date: "2026/12/25", amount: "¥3,450" },
  ] as const;
</script>

<div class="flex flex-col gap-10">
  <header class="flex flex-col gap-2 border-b border-neutral-border pb-6">
    <span class="font-mono text-caption text-neutral-fg-muted">Foundations</span>
    <h1 class="text-display font-bold text-neutral-fg">Typography</h1>
    <p class="text-body text-neutral-fg-muted">
      日本語の可読性とリズムを重視し、6 段階のセマンティックトークン（<code class="font-mono">text-display</code> 〜
      <code class="font-mono">text-caption</code>）と
      <code class="font-mono">Noto Sans JP</code> /
      <code class="font-mono">Noto Sans Mono</code> を元データから生成・定義しています。
    </p>
  </header>

  <section class="flex flex-col gap-3">
    <div class="flex flex-col gap-1">
      <h2 class="text-heading font-bold text-neutral-fg">セマンティックタイプスケール</h2>
      <p class="text-ui text-neutral-fg-muted">
        各トークンはフォントサイズ・行高（line-height）・字間（letter-spacing: 0.02em）をセットで定義しています。同一テキストで段階ごとのサイズ差を比較できます。
      </p>
    </div>

    <div class="divide-y divide-neutral-border rounded-sm border border-neutral-border bg-neutral-bg-elevated">
      {#each tokens.typography.scales as item (item.cls)}
        <div class="flex flex-col gap-2 px-5 py-4">
          <div class="flex flex-wrap items-baseline justify-between gap-2">
            <div class="flex flex-wrap items-baseline gap-2.5">
              <code class="font-mono text-caption font-bold text-primary-fg">
                {item.cls}
              </code>
              <span class="font-mono text-caption text-neutral-fg-muted">
                {item.size} · lh {item.lineHeight} · ls {item.letterSpacing}
              </span>
            </div>
            <span class="text-caption text-neutral-fg-muted">{item.usage}</span>
          </div>
          <p class="{item.cls} {item.weightClass} text-neutral-fg">
            {scaleSample}
          </p>
        </div>
      {/each}
    </div>
  </section>

  <section class="flex flex-col gap-3">
    <div class="flex flex-col gap-1">
      <h2 class="text-heading font-bold text-neutral-fg">フォントウェイト</h2>
      <p class="text-ui text-neutral-fg-muted">
        400・500・700 の 3 段階で情報階層とインタラクションの強弱を整理しています。
      </p>
    </div>

    <div class="divide-y divide-neutral-border rounded-sm border border-neutral-border bg-neutral-bg-elevated">
      {#each tokens.typography.weights as w (w.cls)}
        <div class="flex flex-col gap-1.5 px-5 py-4">
          <div class="flex flex-wrap items-baseline justify-between gap-2">
            <div class="flex items-baseline gap-2">
              <code class="font-mono text-caption font-bold text-primary-fg">{w.cls}</code>
              <span class="font-mono text-caption text-neutral-fg-muted">({w.value})</span>
            </div>
            <span class="text-caption text-neutral-fg-muted">{w.role}</span>
          </div>
          <p class="text-body {w.cls} text-neutral-fg">{weightSample}</p>
        </div>
      {/each}
    </div>
  </section>

  <section class="flex flex-col gap-3">
    <div class="flex flex-col gap-1">
      <h2 class="text-heading font-bold text-neutral-fg">フォントファミリーと等幅数字</h2>
      <p class="text-ui text-neutral-fg-muted">
        本文（<code class="font-mono">font-sans</code>）はプロポーショナル詰め（<code class="font-mono">"palt" 1</code>）で約物の空きを整え、ID・日付・金額・コードには
        <code class="font-mono">font-mono</code> と <code class="font-mono">tabular-nums</code> を併用して縦の桁を揃えます。
      </p>
    </div>

    <div class="flex flex-col gap-4 rounded-sm border border-neutral-border bg-neutral-bg-elevated p-5">
      <div class="flex flex-col gap-1">
        <span class="font-mono text-caption text-neutral-fg-muted">
          font-sans · font-feature-settings: "palt" 1
        </span>
        <p class="font-sans text-body text-neutral-fg">
          「約物（括弧・句読点）」の空きを自然に詰め、日本語の可読性を高めます。
        </p>
      </div>

      <div class="flex flex-col gap-2">
        <span class="font-mono text-caption text-neutral-fg-muted">
          font-mono · tabular-nums
        </span>
        <div class="overflow-x-auto rounded-xs border border-neutral-border">
          <table class="w-full border-collapse font-mono text-caption tabular-nums">
            <thead class="border-b border-neutral-border bg-neutral-bg-subtle text-neutral-fg-muted">
              <tr>
                <th class="px-3 py-2 text-start font-medium">請求 ID</th>
                <th class="px-3 py-2 text-start font-medium">日付</th>
                <th class="px-3 py-2 text-end font-medium">金額</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-neutral-border text-neutral-fg">
              {#each tabularRows as row (row.id)}
                <tr>
                  <td class="px-3 py-2">{row.id}</td>
                  <td class="px-3 py-2 text-neutral-fg-muted">{row.date}</td>
                  <td class="px-3 py-2 text-end">{row.amount}</td>
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>

  <section class="flex flex-col gap-3">
    <div class="flex flex-col gap-1">
      <h2 class="text-heading font-bold text-neutral-fg">組み合わせ例</h2>
      <p class="text-ui text-neutral-fg-muted">
        見出し・本文・UI テキスト・補足を 1 つのカード内で組み合わせた際の視認バランスです。
      </p>
    </div>

    <Card>
      <CardHeader>
        <span class="font-mono text-caption text-neutral-fg-muted">
          WORKSPACE · #2026-0412
        </span>
        <CardTitle>ワークスペースのプラン変更</CardTitle>
        <CardDescription>
          チーム規模に合わせていつでもプランを切り替えられます。
        </CardDescription>
      </CardHeader>
      <CardContent class="flex flex-col gap-3">
        <p class="text-body text-neutral-fg">
          月次・年次プランの切り替えはいつでも管理画面から行えます。変更内容は次回請求日から適用され、現在のプロジェクトデータやメンバー権限はそのまま引き継がれます。
        </p>
        <p class="text-caption text-neutral-fg-muted">
          ※ 定期メンテナンス時間帯（毎月第 3 日曜 01:00〜05:00）はプラン変更を一時停止します。
        </p>
      </CardContent>
      <CardFooter>
        <Button variant="secondary" size="sm">プラン比較を見る</Button>
        <Button variant="primary" size="sm">プランを変更</Button>
      </CardFooter>
    </Card>
  </section>
</div>
