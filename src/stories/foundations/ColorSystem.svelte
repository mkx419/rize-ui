<script lang="ts">
  import { Badge, Card, CardContent, CardDescription, CardHeader, CardTitle } from "#lib/index.ts";

  const pairs = [
    {
      name: "Neutral Body",
      sample: "本文テキスト (neutral-fg / neutral-bg)",
      boxClass: "bg-neutral-bg text-neutral-fg border-neutral-border",
      lightLc: "Lc +104.2",
      darkLc: "Lc -96.2",
      target: "|Lc| ≥ 90",
      oklchLight: "oklch(0.22 0.008 260) on oklch(1 0 none)",
      oklchDark: "oklch(0.95 0.004 260) on oklch(0.19 0.008 260)",
    },
    {
      name: "Neutral Muted",
      sample: "補足・サポートテキスト (neutral-fg-muted)",
      boxClass: "bg-neutral-bg-subtle text-neutral-fg-muted border-neutral-border",
      lightLc: "Lc +75.4",
      darkLc: "Lc -64.8",
      target: "|Lc| ≥ 60",
      oklchLight: "oklch(0.48 0.01 260) on oklch(0.965 0.004 260)",
      oklchDark: "oklch(0.80 0.01 260) on oklch(0.25 0.01 260)",
    },
    {
      name: "Primary Solid",
      sample: "主要アクション (primary-on-solid / primary-solid)",
      boxClass: "bg-primary-solid text-primary-on-solid border-transparent",
      lightLc: "Lc -79.4",
      darkLc: "Lc -76.8",
      target: "|Lc| ≥ 60",
      oklchLight: "oklch(0.55 0.20 260)",
      oklchDark: "oklch(0.57 0.20 260)",
    },
    {
      name: "Primary Subtle",
      sample: "主要サトル表現 (primary-fg / primary-bg)",
      boxClass: "bg-primary-bg text-primary-fg border-primary-border/30",
      lightLc: "Lc +77.8",
      darkLc: "Lc -73.0",
      target: "|Lc| ≥ 65",
      oklchLight: "H=260 65% mix",
      oklchDark: "oklch(0.85 0.072 260)",
    },
    {
      name: "Danger Solid",
      sample: "破壊的操作 (danger-on-solid / danger-solid)",
      boxClass: "bg-danger-solid text-danger-on-solid border-transparent",
      lightLc: "Lc -79.9",
      darkLc: "Lc -78.0",
      target: "|Lc| ≥ 60",
      oklchLight: "oklch(0.55 0.22 25)",
      oklchDark: "oklch(0.57 0.21 25)",
    },
    {
      name: "Danger Subtle",
      sample: "エラー通知 (danger-fg / danger-bg)",
      boxClass: "bg-danger-bg text-danger-fg border-danger-border/30",
      lightLc: "Lc +70.2",
      darkLc: "Lc -71.0",
      target: "|Lc| ≥ 65",
      oklchLight: "H=25 88% mix",
      oklchDark: "oklch(0.85 0.075 25)",
    },
    {
      name: "Success Solid",
      sample: "完了・承認 (success-on-solid / success-solid)",
      boxClass: "bg-success-solid text-success-on-solid border-transparent",
      lightLc: "Lc -80.3",
      darkLc: "Lc +63.7",
      target: "|Lc| ≥ 60",
      oklchLight: "oklch(0.52 0.13 155)",
      oklchDark: "oklch(0.76 0.135 155)",
    },
    {
      name: "Warning Solid",
      sample: "注意・警告 (warning-on-solid / warning-solid)",
      boxClass: "bg-warning-solid text-warning-on-solid border-transparent",
      lightLc: "Lc +62.8",
      darkLc: "Lc +67.1",
      target: "|Lc| ≥ 60",
      oklchLight: "oklch(0.78 0.155 80)",
      oklchDark: "oklch(0.80 0.15 80)",
    },
    {
      name: "Info Solid",
      sample: "情報・案内 (info-on-solid / info-solid)",
      boxClass: "bg-info-solid text-info-on-solid border-transparent",
      lightLc: "Lc -80.6",
      darkLc: "Lc -76.8",
      target: "|Lc| ≥ 60",
      oklchLight: "oklch(0.53 0.12 240)",
      oklchDark: "oklch(0.56 0.12 240)",
    },
  ];

  const charts = [
    { label: "chart-1", cls: "bg-chart-1" },
    { label: "chart-2", cls: "bg-chart-2" },
    { label: "chart-3", cls: "bg-chart-3" },
    { label: "chart-4", cls: "bg-chart-4" },
    { label: "chart-5", cls: "bg-chart-5" },
    { label: "chart-6", cls: "bg-chart-6" },
    { label: "chart-7", cls: "bg-chart-7" },
    { label: "chart-8", cls: "bg-chart-8" },
  ];
</script>

<div class="mx-auto flex max-w-5xl flex-col gap-6">
  <div class="flex flex-col gap-2">
    <div class="flex flex-wrap gap-2">
      <Badge color="primary">OKLCH</Badge>
      <Badge color="success">APCA-W3 検証済</Badge>
      <Badge color="info">100% sRGB ガモット内</Badge>
    </div>
    <h1 class="text-heading font-bold">カラーシステム &amp; APCA-W3 設計根拠</h1>
    <p class="text-ui text-neutral-fg-muted">
      ツールバーの「Theme」からライト / ダークモードを切り替えて確認できます。すべてのトークンは
      OKLCH の知覚均等性と APCA-W3（WCAG 3.0 ドラフト）の極性非対称コントラスト（Lc 値）に基づいて設計しています。
    </p>
  </div>

  <div class="grid gap-4 md:grid-cols-2">
    {#each pairs as item (item.name)}
      <Card>
        <CardContent class="flex flex-col gap-3">
          <div class="flex items-center justify-between gap-2">
            <span class="text-ui font-bold">{item.name}</span>
            <Badge color="neutral" size="sm">{item.target}</Badge>
          </div>
          <div class="rounded-lg border px-4 py-3 text-ui font-bold {item.boxClass}">
            {item.sample}
          </div>
          <div class="flex flex-wrap items-center gap-2 font-mono text-caption text-neutral-fg-muted">
            <span>Light: {item.lightLc}</span>
            <span>/</span>
            <span>Dark: {item.darkLc}</span>
          </div>
          <p class="font-mono text-caption text-neutral-fg-muted">
            L: {item.oklchLight} · D: {item.oklchDark}
          </p>
        </CardContent>
      </Card>
    {/each}
  </div>

  <Card>
    <CardHeader>
      <CardTitle>インタラクティブ境界・フォーカス・チャート</CardTitle>
      <CardDescription>
        neutral-border-strong は Light Lc +69.6 / Dark Lc -46.0（|Lc| ≥ 45）、focus-ring は 2px の背景抜き＋2.5px のアウトラインで Light Lc +80.2 / Dark Lc -74.4 を確保しています。
      </CardDescription>
    </CardHeader>
    <CardContent class="flex flex-col gap-4">
      <div class="flex flex-wrap items-center gap-4">
        <div class="rounded-md border-2 border-neutral-border-strong px-4 py-2 text-ui">
          Control Border (border-strong)
        </div>
        <div class="rounded-md bg-primary-solid px-4 py-2 text-ui font-bold text-primary-on-solid outline-[2.5px] outline-offset-2 outline-focus-ring ring-2 ring-neutral-bg">
          Focus Ring プレビュー
        </div>
      </div>

      <div class="grid grid-cols-4 gap-2 sm:grid-cols-8">
        {#each charts as c (c.label)}
          <div class="flex flex-col items-center gap-1.5">
            <div class="h-10 w-full rounded-md {c.cls}"></div>
            <span class="font-mono text-caption text-neutral-fg-muted">{c.label}</span>
          </div>
        {/each}
      </div>
    </CardContent>
  </Card>
</div>
