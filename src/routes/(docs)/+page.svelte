<script lang="ts">
  import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from "#lib/components/card/index.ts";
  import { CodeBlock } from "#lib/components/code-block/index.ts";
  import {
    CATEGORY_LABELS,
    COMPONENT_CATEGORIES,
    COMPONENTS_REGISTRY,
  } from "../../docs/components-registry.js";
  import DocPageHeader from "../../docs/DocPageHeader.svelte";
  import { docHref } from "../../docs/paths.js";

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
<Button variant="primary" onclick={() => toast.success("保存しました")}>
  保存する
</Button>`;

  const categoryCounts = COMPONENT_CATEGORIES.map((category) => ({
    category,
    label: CATEGORY_LABELS[category],
    items: COMPONENTS_REGISTRY.filter((c) => c.category === category),
  }));
</script>

<svelte:head>
  <title>rize-ui — Svelte 5 UI コンポーネントライブラリ</title>
</svelte:head>

<DocPageHeader
  category="基礎"
  title="rize-ui"
  description="@ui-sdk/svelte をベースに、shadcn/ui のコンポーザブルな設計とデジタル庁デザインシステム（DADS）の明瞭な視認性・アクセシビリティ思想を取り入れた汎用 Svelte 5 コンポーネントライブラリです。"
/>

<section class="flex flex-col gap-4">
  <h2 class="text-heading font-bold text-neutral-fg">特徴</h2>
  <div class="grid gap-4 sm:grid-cols-2">
    <Card>
      <CardHeader>
        <CardTitle>OKLCH + APCA-W3 カラー設計</CardTitle>
        <CardDescription>100% sRGB 色域内・自動生成と数値検証</CardDescription>
      </CardHeader>
      <CardContent class="text-ui text-neutral-fg-muted">
        元データから <code class="font-mono">colorjs.io</code> で Tailwind CSS 定義・Hex 値・APCA コントラストを自動生成しています。各トークンは
        <a href={docHref("/foundations/colors/")} class="text-primary-fg underline underline-offset-4">
          カラー
        </a>
        で確認できます。
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>日本仕様デフォルト</CardTitle>
        <CardDescription>ja-JP・24 時間表記・日本語ラベル</CardDescription>
      </CardHeader>
      <CardContent class="text-ui text-neutral-fg-muted">
        Calendar・DatePicker・DateInput・TimeInput・NumberInput 等はすべて
        <code class="font-mono">locale="ja-JP"</code> を標準採用しています。props で任意のロケールへ上書きできます。
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>完全ツリーシェイキング対応</CardTitle>
        <CardDescription>全 63 コンポーネントのサブパス export</CardDescription>
      </CardHeader>
      <CardContent class="text-ui text-neutral-fg-muted">
        個別サブパス（例: <code class="font-mono">@mkx419/rize-ui/button</code>）とルート import の双方で未使用コードを確実に除去します。
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>AI エージェント対応</CardTitle>
        <CardDescription>llms.txt と Agent Skill を同梱</CardDescription>
      </CardHeader>
      <CardContent class="text-ui text-neutral-fg-muted">
        全コンポーネントの使い分けの指針とプレビューと同じコード例を
        <a href={docHref("/llms.txt")} class="font-mono text-primary-fg underline underline-offset-4">
          /llms.txt
        </a>
        および同梱の <code class="font-mono">skills/rize-ui/</code> として提供しています。
      </CardContent>
    </Card>
  </div>
</section>

<section class="flex flex-col gap-4">
  <h2 class="text-heading font-bold text-neutral-fg">クイックスタート</h2>

  <div class="flex flex-col gap-2">
    <h3 class="text-subhead font-bold text-neutral-fg">1. インストール</h3>
    <CodeBlock code={installSnippet} lang="bash" />
  </div>

  <div class="flex flex-col gap-2">
    <h3 class="text-subhead font-bold text-neutral-fg">2. スタイルシートを読み込む</h3>
    <CodeBlock title="src/routes/layout.css" code={cssSnippet} lang="css" showLang />
  </div>

  <div class="flex flex-col gap-2">
    <h3 class="text-subhead font-bold text-neutral-fg">3. コンポーネントを使う</h3>
    <CodeBlock title="src/routes/+page.svelte" code={usageSnippet} lang="svelte" showLang showLineNumbers />
  </div>
</section>

<section class="flex flex-col gap-4">
  <h2 class="text-heading font-bold text-neutral-fg">
    コンポーネント一覧（全 {COMPONENTS_REGISTRY.length} 種）
  </h2>
  <div class="flex flex-col gap-4">
    {#each categoryCounts as group (group.category)}
      <div class="flex flex-col gap-2">
        <h3 class="text-ui font-bold text-neutral-fg-muted">
          {group.label} ({group.items.length})
        </h3>
        <div class="flex flex-wrap gap-2">
          {#each group.items as item (item.slug)}
            <a
              href={docHref(`/components/${item.slug}/`)}
              class="rounded-xs border border-neutral-border bg-neutral-bg-elevated px-3 py-1.5 text-ui font-medium text-neutral-fg transition-colors hover:border-neutral-border-strong hover:bg-neutral-bg-subtle"
            >
              {item.name}
            </a>
          {/each}
        </div>
      </div>
    {/each}
  </div>
</section>

<section class="flex flex-col gap-3">
  <h2 class="text-heading font-bold text-neutral-fg">謝辞・参考にしたプロジェクト</h2>
  <p class="text-ui text-neutral-fg-muted">
    rize-ui の設計・実装は以下のオープンソースおよびパブリックなデザインシステムの知見に大きく支えられています。開発・公開されているすべてのコントリビューターの皆様に感謝いたします。
  </p>
  <ul class="divide-y divide-neutral-border rounded-sm border border-neutral-border bg-neutral-bg-elevated text-ui">
    <li class="flex flex-col gap-1 px-5 py-3.5">
      <a
        href="https://ui.shadcn.com/"
        target="_blank"
        rel="noopener noreferrer"
        class="font-bold text-primary-fg underline-offset-4 hover:underline"
      >
        shadcn/ui
      </a>
      <span class="text-caption text-neutral-fg-muted">
        コンポーザブルなコンポーネント設計、明快なバリアント構成、使いやすいドキュメント構成の大きな指針となっています。
      </span>
    </li>
    <li class="flex flex-col gap-1 px-5 py-3.5">
      <a
        href="https://design.digital.go.jp/"
        target="_blank"
        rel="noopener noreferrer"
        class="font-bold text-primary-fg underline-offset-4 hover:underline"
      >
        デジタル庁デザインシステム（DADS）
      </a>
      <span class="text-caption text-neutral-fg-muted">
        日本語の可読性を重視したタイプスケール、視認性の高いフォーカスリング、アクセシビリティへの配慮を参考にしています。
      </span>
    </li>
    <li class="flex flex-col gap-1 px-5 py-3.5">
      <a
        href="https://ui-sdk.dev/"
        target="_blank"
        rel="noopener noreferrer"
        class="font-bold text-primary-fg underline-offset-4 hover:underline"
      >
        UI SDK (@ui-sdk/svelte)
      </a>
      <span class="text-caption text-neutral-fg-muted">
        WAI-ARIA 準拠の振る舞い、キーボードナビゲーション、フォーカス管理、RTL・エージェント対応の堅牢な基盤を提供しています。
      </span>
    </li>
    <li class="flex flex-col gap-1 px-5 py-3.5">
      <a
        href="https://lucide.dev/"
        target="_blank"
        rel="noopener noreferrer"
        class="font-bold text-primary-fg underline-offset-4 hover:underline"
      >
        Lucide
      </a>
      <span class="text-caption text-neutral-fg-muted">
        すべての内蔵アイコンに軽量で一貫性のある Lucide アイコンを採用しています。
      </span>
    </li>
  </ul>
</section>
