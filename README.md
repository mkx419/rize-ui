# rize-ui

**Svelte 5** + **Tailwind CSS v4** + **[@ui-sdk/svelte](https://ui-sdk.dev)** をベースに、**shadcn/ui** と **デジタル庁デザインシステム（DADS）** を参考にして構築した汎用 UI コンポーネントライブラリです。

- **ドキュメント＆デモ**: https://mkx419.github.io/rize-ui/
- **llms.txt**: https://mkx419.github.io/rize-ui/llms.txt

## 主な特徴

- **全 63 コンポーネント**: フォーム・選択・レイアウト・ナビゲーション・データ表示・オーバーレイ・フィードバックまで汎用 UI を網羅。
- **OKLCH + APCA-W3 検証済みカラーシステム**: sRGB 色域内でライト／ダーク両対応の知覚コントラストを数値検証。非重複 2 層フォーカスリングを採用。
- **日本仕様デフォルト**: `Calendar`・`DatePicker`・`DateInput`・`TimeInput`（24時間表記）・`NumberInput`・`Meter`・`Progress`・`Slider` で `locale="ja-JP"` をデフォルト設定（props で上書き可能）。
- **アクセシビリティ＆エージェント対応**: WAI-ARIA 準拠・キーボード操作・RTL 対応・`@ui-sdk/svelte/agent` に加え、ベストプラクティスと単一ソースコード例を同梱した Agent Skill（`skills/rize-ui/`）と `/llms.txt` を提供。
- **ツリーシェイキング最適化**: `"sideEffects": ["*.css"]` と全 63 コンポーネントのサブパス export を提供。ルート import でもサブパス import でも未使用コンポーネントを完全に除去します。
- **Lucide アイコン統一**: すべての内蔵アイコンに `@lucide/svelte/icons/*` を採用。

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

ルートからの一括 import・個別サブパス import のどちらもツリーシェイキングに対応しています。開発サーバーの起動速度を重視する場合はサブパス import を推奨します。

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

`<html>` 要素に `.dark` クラスを付与するとダークテーマへ切り替わります。

```ts
document.documentElement.classList.toggle("dark", isDark);
```

## コンポーネント一覧

| カテゴリ         | コンポーネント                                                                                                                                                                                                                                                        |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Actions**      | `Button` / `ButtonGroup`, `SegmentedControl`, `Toggle` / `ToggleGroup`, `Toolbar`                                                                                                                                                                                     |
| **Forms**        | `Autocomplete`, `Calendar`, `Checkbox`, `ColorPicker`, `Combobox`, `DateInput`, `DatePicker`, `Field`, `FileInput`, `Input`, `Label`, `Listbox`, `NumberInput`, `OTPInput`, `PasswordInput`, `Radio`, `Rating`, `Select`, `Slider`, `Switch`, `Textarea`, `TimeInput` |
| **Layout**       | `AspectRatio`, `Card`, `Collapsible`, `Resizable`, `ScrollArea`, `Separator`                                                                                                                                                                                          |
| **Navigation**   | `Accordion`, `Breadcrumb`, `Carousel`, `Menubar`, `NavigationMenu`, `Pagination`, `Stepper`, `Tabs`                                                                                                                                                                   |
| **Data Display** | `Avatar`, `Badge`, `CodeBlock`, `Empty`, `Kbd`, `Meter`, `Skeleton`, `Table`, `Timeline`, `Tree`                                                                                                                                                                      |
| **Feedback**     | `Alert`, `Progress`, `Spinner`, `Toast` (`Toaster` / `toast`)                                                                                                                                                                                                         |
| **Overlays**     | `AlertDialog`, `Command`, `Dialog`, `Drawer`, `HoverCard`, `Menu`, `Popover`, `Tooltip`                                                                                                                                                                               |
| **Utility**      | `Head`, `cn`, `tv` (`@mkx419/rize-ui/utils`)                                                                                                                                                                                                                          |

詳細な使い方・インタラクティブなデモ・APCA カラー設計根拠（Hex コピー対応）は [ドキュメントサイト](https://mkx419.github.io/rize-ui/) を参照してください。

## 開発コマンド

このプロジェクトは [Vite+](https://viteplus.dev/) (`vp`) を使用しています。

```bash
vp install              # 依存関係のインストール
vp run dev              # ドキュメント＆デモサイトを起動 (http://localhost:5173)
vp run tokens:generate  # カラートークン CSS・ドキュメント JSON を再生成
vp run skills:generate  # skills/rize-ui/ (SKILL.md + references) を再生成
vp check                # フォーマット・Lint・型チェック
vp run check            # svelte-check 実行
vp test --run           # ユニット・トークン（sRGB/APCA）・ツリーシェイキングテスト
vp run build            # 静的ドキュメントビルド + svelte-package + publint
```

## 謝辞

rize-ui は以下のプロジェクトの設計思想・基盤に大きく支えられています。開発・公開されている皆様に感謝いたします。

- [shadcn/ui](https://ui.shadcn.com/) — コンポーザブルなコンポーネント設計と API・ドキュメント構成
- [デジタル庁デザインシステム（DADS）](https://design.digital.go.jp/) — 日本語タイポグラフィ・フォーカス視認性・アクセシビリティ指針
- [UI SDK](https://ui-sdk.dev/) (`@ui-sdk/svelte`) — WAI-ARIA・キーボード操作・フォーカス管理・エージェント対応のヘッドレス基盤
- [Lucide](https://lucide.dev/) — 内蔵アイコンセット

## ライセンス

[MIT](./LICENSE)
