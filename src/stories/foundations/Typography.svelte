<script lang="ts">
  import {
    Badge,
    Button,
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
    Separator,
  } from "#lib/index.ts";

  const scales = [
    {
      cls: "text-display",
      token: "--text-display",
      size: "2rem (32px)",
      lineHeight: "1.4",
      letterSpacing: "0.02em",
      weightClass: "font-bold",
      usage: "ページタイトル・ヒーロー見出し",
      sample: "オンライン申請ポータル 2026",
    },
    {
      cls: "text-heading",
      token: "--text-heading",
      size: "1.5rem (24px)",
      lineHeight: "1.45",
      letterSpacing: "0.02em",
      weightClass: "font-bold",
      usage: "セクション見出し・ダイアログタイトル",
      sample: "手続きの基本情報と提出書類",
    },
    {
      cls: "text-subhead",
      token: "--text-subhead",
      size: "1.125rem (18px)",
      lineHeight: "1.5",
      letterSpacing: "0.02em",
      weightClass: "font-bold",
      usage: "カードタイトル・サブセクション見出し",
      sample: "電子証明書の有効期限を確認してください",
    },
    {
      cls: "text-body",
      token: "--text-body",
      size: "1rem (16px)",
      lineHeight: "1.7",
      letterSpacing: "0.02em",
      weightClass: "font-normal",
      usage: "長文の本文・説明テキスト・lg コントロール",
      sample:
        "マイナンバーカードを利用すると、窓口に来庁することなく 24 時間オンラインで各種手続きの申請と進捗確認が行えます。",
    },
    {
      cls: "text-ui",
      token: "--text-ui",
      size: "0.875rem (14px)",
      lineHeight: "1.5",
      letterSpacing: "0.02em",
      weightClass: "font-normal",
      usage: "ボタン・入力欄・タブ・テーブル・メニュー項目",
      sample: "申請番号 #2026-04128 の審査状況を確認する",
    },
    {
      cls: "text-caption",
      token: "--text-caption",
      size: "0.75rem (12px)",
      lineHeight: "1.4",
      letterSpacing: "0.02em",
      weightClass: "font-normal",
      usage: "補足注記・バッジ・タイムスタンプ・sm/xs ボタン",
      sample: "最終更新: 2026/12/25 04:30 (JST) · PDF / PNG 最大 10MB",
    },
  ] as const;

  const weights = [
    {
      cls: "font-normal",
      value: "400",
      role: "本文・補足文・フォーム入力値・無効状態",
      sample: "標準ウェイトで長文の可読性を確保します。",
    },
    {
      cls: "font-medium",
      value: "500",
      role: "汎用ボタン（secondary / subtle / ghost）・タブ・トグル・ページネーション",
      sample: "補助操作やナビゲーションを軽快に際立たせます。",
    },
    {
      cls: "font-bold",
      value: "700",
      role: "見出し・フィールドラベル・主要 CTA（primary / danger）・バッジ",
      sample: "重要な階層と主要アクションを明確に示します。",
    },
  ] as const;

  const tabularRows = [
    { id: "APP-2026-001", date: "2026/04/01", amount: "¥12,800" },
    { id: "APP-2026-019", date: "2026/11/18", amount: "¥1,050,000" },
    { id: "APP-2026-104", date: "2026/12/25", amount: "¥3,450" },
  ] as const;
</script>

<div class="mx-auto flex max-w-5xl flex-col gap-6">
  <header class="flex flex-col gap-2">
    <h1 class="text-heading font-bold text-neutral-fg">
      タイポグラフィ &amp; DADS セマンティックスケール
    </h1>
    <p class="text-ui text-neutral-fg-muted">
      日本語の視認性とリズムを重視し、デジタル庁デザインシステム（DADS）に準拠した
      6 段階のセマンティックトークン（<code class="font-mono">text-display</code> 〜
      <code class="font-mono">text-caption</code>）と
      <code class="font-mono">Noto Sans JP</code> /
      <code class="font-mono">Noto Sans Mono</code> を定義しています。
    </p>
  </header>

  <Card>
    <CardHeader>
      <CardTitle>セマンティックタイプスケール</CardTitle>
      <CardDescription>
        各トークンはフォントサイズ・行高（line-height）・字間（letter-spacing: 0.02em）をセットで定義しています。
      </CardDescription>
    </CardHeader>
    <CardContent class="flex flex-col divide-y divide-neutral-border p-0">
      {#each scales as item (item.cls)}
        <div class="flex flex-col gap-2 px-5 py-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-2">
              <Badge variant="subtle" color="primary" size="sm">
                <span class="font-mono">{item.cls}</span>
              </Badge>
              <span class="font-mono text-caption text-neutral-fg-muted">
                {item.size} / lh {item.lineHeight} / ls {item.letterSpacing}
              </span>
            </div>
            <span class="text-caption text-neutral-fg-muted">{item.usage}</span>
          </div>
          <p class="{item.cls} {item.weightClass} text-neutral-fg">
            {item.sample}
          </p>
        </div>
      {/each}
    </CardContent>
  </Card>

  <div class="grid gap-4 md:grid-cols-2">
    <Card>
      <CardHeader>
        <CardTitle>フォントウェイトの使い分け</CardTitle>
        <CardDescription>
          3 段階のウェイトで情報階層とインタラクションの強弱を整理しています。
        </CardDescription>
      </CardHeader>
      <CardContent class="flex flex-col gap-4">
        {#each weights as w (w.cls)}
          <div class="flex flex-col gap-1">
            <div class="flex items-center gap-2">
              <code class="font-mono text-caption text-primary-fg">{w.cls}</code>
              <span class="font-mono text-caption text-neutral-fg-muted">({w.value})</span>
            </div>
            <p class="text-ui {w.cls} text-neutral-fg">{w.sample}</p>
            <p class="text-caption text-neutral-fg-muted">{w.role}</p>
          </div>
        {/each}
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>フォントファミリー・等幅数字</CardTitle>
        <CardDescription>
          本文はプロポーショナル詰め（"palt" 1）、コード・ID・数値列は font-mono と tabular-nums を併用します。
        </CardDescription>
      </CardHeader>
      <CardContent class="flex flex-col gap-4">
        <div class="flex flex-col gap-1">
          <span class="font-mono text-caption text-neutral-fg-muted">
            font-sans · font-feature-settings: "palt" 1
          </span>
          <p class="font-sans text-ui text-neutral-fg">
            「約物（括弧・句読点）」の空きを自然に詰め、日本語の可読性を高めます。
          </p>
        </div>

        <Separator />

        <div class="flex flex-col gap-2">
          <span class="font-mono text-caption text-neutral-fg-muted">
            font-mono · tabular-nums · "liga" 1, "calt" 1
          </span>
          <div class="overflow-hidden rounded-xs border border-neutral-border">
            <table class="w-full border-collapse font-mono text-caption tabular-nums">
              <thead class="border-b border-neutral-border bg-neutral-bg-subtle text-neutral-fg-muted">
                <tr>
                  <th class="px-3 py-1.5 text-start font-medium">申請 ID</th>
                  <th class="px-3 py-1.5 text-start font-medium">日付</th>
                  <th class="px-3 py-1.5 text-end font-medium">金額</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-neutral-border text-neutral-fg">
                {#each tabularRows as row (row.id)}
                  <tr>
                    <td class="px-3 py-1.5">{row.id}</td>
                    <td class="px-3 py-1.5 text-neutral-fg-muted">{row.date}</td>
                    <td class="px-3 py-1.5 text-end">{row.amount}</td>
                  </tr>
                {/each}
              </tbody>
            </table>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>

  <Card>
    <CardHeader>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-col gap-1">
          <span class="font-mono text-caption text-neutral-fg-muted">
            COMPOSITION EXAMPLE · #2026-04128
          </span>
          <CardTitle>電子証明書の更新手続き</CardTitle>
        </div>
        <Badge variant="dot" color="success">受付中</Badge>
      </div>
      <CardDescription>
        見出し・本文・UI テキスト・補足を組み合わせたときの実際の視認バランス例です。
      </CardDescription>
    </CardHeader>
    <CardContent class="flex flex-col gap-3">
      <p class="text-body text-neutral-fg">
        有効期限の 3 か月前からオンラインでの事前予約が可能です。予約確定後に発行される受付番号を控え、マイナンバーカード本体および暗証番号をご準備のうえ手続きを開始してください。
      </p>
      <p class="text-caption text-neutral-fg-muted">
        ※ システムメンテナンス時間帯（毎月第 3 日曜 01:00〜05:00）は手続きを一時停止します。
      </p>
    </CardContent>
    <CardFooter>
      <Button variant="secondary" size="sm">案内を読む</Button>
      <Button variant="primary" size="sm">更新手続きを開始</Button>
    </CardFooter>
  </Card>
</div>
