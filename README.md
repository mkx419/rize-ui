# rize-ui

Svelte 5 + Tailwind CSS v4 + [@ui-sdk/svelte](https://ui-sdk.dev) をベースに、shadcn/ui とデジタル庁デザインシステム（DADS）を参考にして構築した汎用 UI コンポーネントライブラリです。

- ドキュメント・デモ: https://mkx419.github.io/rize-ui/
- llms.txt: https://mkx419.github.io/rize-ui/llms.txt

## 特徴

- 全 63 コンポーネントでフォーム・選択・レイアウト・ナビゲーション・データ表示・オーバーレイ・フィードバックまでの汎用 UI を網羅しています。
- OKLCH と APCA-W3 にもとづいて sRGB 色域内でライトモード・ダークモード両対応の知覚コントラストを数値検証し、非重複の 2 層フォーカスリングを採用しています。
- `Calendar`・`DatePicker`・`DateInput`・`TimeInput`（24 時間表記）・`NumberInput`・`Meter`・`Progress`・`Slider` では `locale="ja-JP"` をデフォルト設定としており、props で上書きできます。
- WAI-ARIA 準拠・キーボード操作・RTL 対応・`@ui-sdk/svelte/agent` に加え、使い分けの指針とコード例をまとめた Agent Skill（`skills/rize-ui/`）と `/llms.txt` を提供しています。
- `"sideEffects": ["*.css"]` と全 63 コンポーネントのサブパス export を備え、ルート import でもサブパス import でも未使用コンポーネントを完全に除去します。
- 内蔵アイコンはすべて `@lucide/svelte/icons/*`（Lucide）で統一しています。

## インストール

```bash
pnpm add @mkx419/rize-ui cn
```

> `svelte` (`^5.0.0`) および `cn` (`^0.5.0`) を peerDependency として必要とします。

## セットアップ

### 1. スタイルシートを読み込む

アプリのルート CSS（例: `src/routes/layout.css`）で `@mkx419/rize-ui/styles.css` を読み込みます。

```css
@import "@mkx419/rize-ui/styles.css";
```

### 2. Toaster をルートレイアウトに配置（通知を使う場合）

```svelte
<script lang="ts">
  import { Toaster } from "@mkx419/rize-ui/toast";

  let { children } = $props();
</script>

{@render children()}
<Toaster />
```

### 3. コンポーネントを使う

ルートからの一括 import と個別サブパス import のどちらもツリーシェイキングに対応しています。開発サーバーの起動速度を重視する場合はサブパス import を推奨します。

```svelte
<script lang="ts">
  // サブパス import（推奨）
  import { Button } from "@mkx419/rize-ui/button";
  import { DatePicker } from "@mkx419/rize-ui/date-picker";
  import { toast } from "@mkx419/rize-ui/toast";

  // ルート import もツリーシェイキング対応
  // import { Button, DatePicker, toast } from "@mkx419/rize-ui";

  let date = $state<string | null>(null);
</script>

<DatePicker inputLabel="予約日" showHint bind:value={date} />
<Button variant="primary" onclick={() => toast.success("保存しました")}>
  保存する
</Button>
```

### ダークモード

`<html>` 要素に `.dark` クラスを付与するとダークモードへ切り替わります。

```ts
document.documentElement.classList.toggle("dark", isDark);
```

## コンポーネント一覧

| カテゴリ       | コンポーネント                                                                                                                                                                                                                                                        |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| アクション     | `Button` / `ButtonGroup`, `SegmentedControl`, `Toggle` / `ToggleGroup`, `Toolbar`                                                                                                                                                                                     |
| フォーム       | `Autocomplete`, `Calendar`, `Checkbox`, `ColorPicker`, `Combobox`, `DateInput`, `DatePicker`, `Field`, `FileInput`, `Input`, `Label`, `Listbox`, `NumberInput`, `OTPInput`, `PasswordInput`, `Radio`, `Rating`, `Select`, `Slider`, `Switch`, `Textarea`, `TimeInput` |
| レイアウト     | `AspectRatio`, `Card`, `Collapsible`, `Resizable`, `ScrollArea`, `Separator`                                                                                                                                                                                          |
| ナビゲーション | `Accordion`, `Breadcrumb`, `Carousel`, `Menubar`, `NavigationMenu`, `Pagination`, `Stepper`, `Tabs`                                                                                                                                                                   |
| データ表示     | `Avatar`, `Badge`, `CodeBlock`, `Empty`, `Kbd`, `Meter`, `Skeleton`, `Table`, `Timeline`, `Tree`                                                                                                                                                                      |
| フィードバック | `Alert`, `Progress`, `Spinner`, `Toast` (`Toaster` / `toast`)                                                                                                                                                                                                         |
| オーバーレイ   | `AlertDialog`, `Command`, `Dialog`, `Drawer`, `HoverCard`, `Menu`, `Popover`, `Tooltip`                                                                                                                                                                               |
| ユーティリティ | `Head`, `cn`, `tv` (`@mkx419/rize-ui/utils`)                                                                                                                                                                                                                          |

詳細な使い方やデモ、カラー設計の詳細は [ドキュメントサイト](https://mkx419.github.io/rize-ui/) を参照してください。

## 開発コマンド

このプロジェクトは [Vite+](https://viteplus.dev/) (`vp`) を使用しています。

```bash
vp install              # 依存関係のインストール
vp run dev              # ドキュメント＆デモサイトを起動 (http://localhost:5173)
vp run tokens:generate  # カラートークン CSS・ドキュメント JSON を再生成
vp run docs:generate    # @component / JSDoc からコンポーネントメタデータ JSON を再生成
vp run skills:generate  # skills/rize-ui/ (SKILL.md + references) を再生成
vp run generate         # トークン・ドキュメント・スキルを一括再生成
vp check                # フォーマット・Lint・型チェック
vp run check            # svelte-check 実行
vp test --run           # ユニット・トークン（sRGB/APCA）・ツリーシェイキングテスト
vp run build            # 静的ドキュメントビルド + svelte-package + publint
```

## 謝辞

rize-ui は以下のプロジェクトの設計思想と基盤に大きく支えられています。開発・公開されている皆様に感謝いたします。

- [shadcn/ui](https://ui.shadcn.com/): コンポーザブルなコンポーネント設計と API・ドキュメント構成
- [デジタル庁デザインシステム（DADS）](https://design.digital.go.jp/): 日本語タイポグラフィ・フォーカス視認性・アクセシビリティの指針
- [UI SDK](https://ui-sdk.dev/) (`@ui-sdk/svelte`): WAI-ARIA・キーボード操作・フォーカス管理・エージェント対応のヘッドレス基盤
- [Lucide](https://lucide.dev/): 内蔵アイコンセット

## ライセンス

[MIT](./LICENSE)
