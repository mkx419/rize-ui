<script lang="ts">
  import { Alert, AlertDescription, AlertTitle } from "#lib/components/alert/index.ts";
  import { Badge } from "#lib/components/badge/index.ts";
  import { Button } from "#lib/components/button/index.ts";
  import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from "#lib/components/card/index.ts";
  import { Separator } from "#lib/components/separator/index.ts";
  import { toast } from "#lib/components/toast/index.ts";

  const categories = [
    {
      name: "Actions",
      count: 4,
      items: "Button, SegmentedControl, Toggle, Toolbar",
    },
    {
      name: "Forms",
      count: 22,
      items:
        "Autocomplete, Calendar, Checkbox, ColorPicker, Combobox, DateInput, DatePicker, Field, FileInput, Input, Label, Listbox, NumberInput, OTPInput, PasswordInput, Radio, Rating, Select, Slider, Switch, Textarea, TimeInput",
    },
    {
      name: "Layout",
      count: 6,
      items: "AspectRatio, Card, Collapsible, Resizable, ScrollArea, Separator",
    },
    {
      name: "Navigation",
      count: 8,
      items:
        "Accordion, Breadcrumb, Carousel, Menubar, NavigationMenu, Pagination, Stepper, Tabs",
    },
    {
      name: "Data Display",
      count: 9,
      items: "Avatar, Badge, Empty, Kbd, Meter, Skeleton, Table, Timeline, Tree",
    },
    {
      name: "Feedback",
      count: 4,
      items: "Alert, Progress, Spinner, Toast",
    },
    {
      name: "Overlays",
      count: 8,
      items:
        "AlertDialog, Command, Dialog, Drawer, HoverCard, Menu, Popover, Tooltip",
    },
  ];

  const installSnippet = `pnpm add @mkx419/rize-ui cn`;

  const cssSnippet = `/* src/routes/layout.css */
@import "@mkx419/rize-ui/styles.css";`;

  const closeScript = "</" + "script>";
  const usageSnippet = `<script lang="ts">
  import { Button } from "@mkx419/rize-ui/button";
  import { DatePicker } from "@mkx419/rize-ui/date-picker";
  import { toast } from "@mkx419/rize-ui/toast";

  let date = $state<string | null>(null);
${closeScript}

<DatePicker inputLabel="予約日" showHint bind:value={date} />
<Button variant="solid" color="primary" onclick={() => toast.success("保存しました")}>
  保存する
</Button>`;
</script>

<div class="mx-auto flex max-w-4xl flex-col gap-8 py-4">
  <header class="flex flex-col gap-3">
    <div class="flex flex-wrap items-center gap-2">
      <Badge color="primary">Svelte 5</Badge>
      <Badge color="info">Tailwind CSS v4</Badge>
      <Badge color="success">APCA-W3 検証済</Badge>
      <Badge variant="outline" color="neutral" dot>Tree-Shakeable</Badge>
    </div>
    <h1 class="text-display font-bold text-neutral-fg">rize-ui</h1>
    <p class="text-body text-neutral-fg-muted">
      <strong>@ui-sdk/svelte</strong> を土台に、<strong>shadcn/ui</strong> と
      <strong>デジタル庁デザインシステム（DADS）</strong>
      の設計思想を取り入れた汎用 Svelte 5 コンポーネントライブラリです。上部のツールバーからライト／ダークモードを切り替えながら全 61 種の UI コンポーネントとカラーシステムを確認できます。
    </p>
    <div class="flex flex-wrap items-center gap-2 pt-1">
      <Button
        variant="solid"
        color="primary"
        onclick={() =>
          toast.success("rize-ui へようこそ", {
            description: "左のサイドバーから各コンポーネントを試せます。",
          })}
      >
        トースト通知を試す
      </Button>
      <Button
        variant="outline"
        onclick={() => {
          navigator.clipboard?.writeText(installSnippet);
          toast("インストールコマンドをコピーしました");
        }}
      >
        インストールコマンドをコピー
      </Button>
    </div>
  </header>

  <Separator />

  <section class="grid gap-4 sm:grid-cols-2">
    <Card>
      <CardHeader>
        <CardTitle>OKLCH + APCA-W3 カラー設計</CardTitle>
        <CardDescription>知覚コントラストを数値検証済み</CardDescription>
      </CardHeader>
      <CardContent class="text-ui text-neutral-fg-muted">
        ライト・ダーク双方で 100% sRGB ガモット内に収め、本文・補助文・枠線・フォーカスリングのすべてを APCA-W3 基準で設計しています。詳細は左メニューの
        <strong>Foundations / Color System</strong> をご覧ください。
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>日本仕様デフォルト</CardTitle>
        <CardDescription>ja-JP・24時間表記・自然な日本語ラベル</CardDescription>
      </CardHeader>
      <CardContent class="text-ui text-neutral-fg-muted">
        Calendar・DatePicker・DateInput（YYYY/MM/DD）・TimeInput（24時間表記）・NumberInput 等はすべて
        <code class="font-mono">locale="ja-JP"</code> を標準採用。props で任意のロケールへ上書きできます。
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>完全ツリーシェイキング対応</CardTitle>
        <CardDescription>サブパス export + sideEffects 宣言</CardDescription>
      </CardHeader>
      <CardContent class="text-ui text-neutral-fg-muted">
        全 62 コンポーネントの個別サブパス（例: <code class="font-mono">@mkx419/rize-ui/button</code>）を提供。ルートからの一括 import でも未使用コンポーネントと不要な依存を確実に除去します。
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>アクセシビリティ＆操作性</CardTitle>
        <CardDescription>WAI-ARIA・キーボード・RTL・エージェント対応</CardDescription>
      </CardHeader>
      <CardContent class="text-ui text-neutral-fg-muted">
        フォーカス管理・ロービングタブインデックス・スクリーンリーダー読み上げを
        <code class="font-mono">@ui-sdk/svelte</code> により標準装備しています。
      </CardContent>
    </Card>
  </section>

  <section class="flex flex-col gap-4">
    <h2 class="text-heading font-bold text-neutral-fg">クイックスタート</h2>

    <div class="flex flex-col gap-2">
      <h3 class="text-subhead font-bold text-neutral-fg">1. インストール</h3>
      <pre
        class="overflow-x-auto rounded-lg border border-neutral-border bg-neutral-bg-subtle p-4 font-mono text-ui text-neutral-fg"
      ><code>{installSnippet}</code></pre>
    </div>

    <div class="flex flex-col gap-2">
      <h3 class="text-subhead font-bold text-neutral-fg">2. スタイルシートを読み込む</h3>
      <pre
        class="overflow-x-auto rounded-lg border border-neutral-border bg-neutral-bg-subtle p-4 font-mono text-ui text-neutral-fg"
      ><code>{cssSnippet}</code></pre>
    </div>

    <div class="flex flex-col gap-2">
      <h3 class="text-subhead font-bold text-neutral-fg">3. コンポーネントを利用する</h3>
      <pre
        class="overflow-x-auto rounded-lg border border-neutral-border bg-neutral-bg-subtle p-4 font-mono text-ui text-neutral-fg"
      ><code>{usageSnippet}</code></pre>
    </div>

    <Alert color="info" variant="subtle">
      <AlertTitle>ダークモードの切り替え</AlertTitle>
      <AlertDescription>
        ルート要素（<code class="font-mono">&lt;html&gt;</code>）に
        <code class="font-mono">.dark</code> クラスを付与することでダークテーマが適用されます。
      </AlertDescription>
    </Alert>
  </section>

  <section class="flex flex-col gap-4">
    <h2 class="text-heading font-bold text-neutral-fg">コンポーネント一覧（全 61 UI + Head）</h2>
    <div class="overflow-hidden rounded-xl border border-neutral-border">
      <table class="w-full border-collapse text-start text-ui">
        <thead class="border-b border-neutral-border bg-neutral-bg-subtle">
          <tr>
            <th class="px-4 py-2.5 text-start font-bold text-neutral-fg">カテゴリ</th>
            <th class="px-4 py-2.5 text-end font-bold text-neutral-fg">数</th>
            <th class="px-4 py-2.5 text-start font-bold text-neutral-fg">コンポーネント</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-neutral-border bg-neutral-bg-elevated">
          {#each categories as cat (cat.name)}
            <tr>
              <td class="px-4 py-3 font-bold whitespace-nowrap text-neutral-fg">
                {cat.name}
              </td>
              <td class="px-4 py-3 text-end font-mono tabular-nums text-neutral-fg-muted">
                {cat.count}
              </td>
              <td class="px-4 py-3 font-mono text-caption text-neutral-fg-muted">
                {cat.items}
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </section>
</div>
