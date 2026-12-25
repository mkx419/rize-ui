export interface StoryTemplateContext {
  storyName?: string;
  args?: Record<string, unknown>;
}

export interface ResolvedStoryDocMeta {
  /** Component display name */
  name: string;
  /** Category name in Storybook */
  category: string;
  /** Concise Japanese summary */
  summary: string;
  /** Subpath import specifier(s) matching the active template */
  importPath: string;
  /** UI SDK Svelte component doc slug, when backed by @ui-sdk/svelte */
  uiSdkSlug?: string;
  /** Complete copy-pasteable Svelte SFC template */
  code: string;
}

interface TemplateOutput {
  imports?: string;
  script?: string;
  markup: string;
}

interface RawStoryDocMeta {
  summary: string;
  importPath: string;
  uiSdkSlug?: string;
  template: string | ((ctx: StoryTemplateContext) => string | TemplateOutput);
}

export const UI_SDK_DOCS_BASE = "https://ui-sdk.dev/docs/svelte/components";

function attr(name: string, value: unknown, defaultValue?: unknown): string {
  if (value === undefined || value === null || value === false || value === defaultValue) {
    return "";
  }
  if (value === true) return ` ${name}`;
  if (typeof value === "number") return ` ${name}={${value}}`;
  if (typeof value === "string") return ` ${name}=${JSON.stringify(value)}`;
  return "";
}

function strArg(args: Record<string, unknown> | undefined, key: string, fallback: string): string {
  const val = args?.[key];
  return typeof val === "string" && val.length > 0 ? val : fallback;
}

function numArg(args: Record<string, unknown> | undefined, key: string, fallback: number): number {
  const val = args?.[key];
  return typeof val === "number" && !Number.isNaN(val) ? val : fallback;
}

function boolArg(
  args: Record<string, unknown> | undefined,
  key: string,
  fallback = false,
): boolean {
  const val = args?.[key];
  return typeof val === "boolean" ? val : fallback;
}

function formatSfc(imports: string, script: string | undefined, markup: string): string {
  const indent = (block: string) =>
    block
      .trim()
      .split("\n")
      .map((line) => (line.length > 0 ? `  ${line}` : ""))
      .join("\n");

  const scriptLines = [indent(imports)];
  if (script && script.trim().length > 0) {
    scriptLines.push("", indent(script));
  }
  return `<script lang="ts">\n${scriptLines.join("\n")}\n</script>\n\n${markup.trim()}`;
}

const RAW_META: Record<string, RawStoryDocMeta> = {
  "Actions/Button": {
    summary:
      "primary / secondary / ghost / danger / danger-outline の 5 バリアントと lg / md / sm / xs / icon* サイズを備えたボタン。",
    importPath: 'import { Button } from "@mkx419/rize-ui/button";',
    uiSdkSlug: "button",
    template: ({ args }) => {
      if (boolArg(args, "showMatrix")) {
        return `<div class="flex flex-wrap items-center gap-2">
  <Button variant="primary">Primary</Button>
  <Button variant="secondary">Secondary</Button>
  <Button variant="ghost">Ghost</Button>
  <Button variant="danger">Danger</Button>
  <Button variant="danger-outline">Danger Outline</Button>
</div>`;
      }
      const variant = strArg(args, "variant", "primary");
      const size = strArg(args, "size", "md");
      const disabled = boolArg(args, "disabled");
      const label = strArg(args, "label", "保存する");
      const isIcon = size.startsWith("icon");
      if (isIcon) {
        const iconSize =
          size === "icon-xs" || size === "icon-sm"
            ? "size-3.5"
            : size === "icon-lg"
              ? "size-5"
              : "size-4";
        return {
          imports: [
            'import Settings from "@lucide/svelte/icons/settings";',
            'import { Button } from "@mkx419/rize-ui/button";',
          ].join("\n"),
          markup: `<Button${attr("variant", variant)}${attr("size", size)}${attr("disabled", disabled)} aria-label=${JSON.stringify(label)}>
  <Settings aria-hidden="true" class="${iconSize}" />
</Button>`,
        };
      }
      return `<Button${attr("variant", variant)}${attr("size", size, "md")}${attr("disabled", disabled)}>${label}</Button>`;
    },
  },
  "Actions/ButtonGroup": {
    summary:
      "複数のボタンやメニュートリガーを共有 1px ボーダーで隙間なく連結するグループコンテナ。",
    importPath: 'import { Button, ButtonGroup } from "@mkx419/rize-ui/button";',
    template: ({ args }) => {
      const mode = strArg(args, "mode", "default");
      const size = strArg(args, "size", "md");
      if (mode === "icons") {
        const btnSize = size === "sm" ? "icon-sm" : "icon";
        return {
          imports: [
            'import AlignCenter from "@lucide/svelte/icons/align-center";',
            'import AlignLeft from "@lucide/svelte/icons/align-left";',
            'import AlignRight from "@lucide/svelte/icons/align-right";',
            'import { Button, ButtonGroup } from "@mkx419/rize-ui/button";',
          ].join("\n"),
          markup: `<ButtonGroup aria-label="テキスト配置">
  <Button variant="secondary" size="${btnSize}" aria-label="左揃え"><AlignLeft aria-hidden="true" class="size-4" /></Button>
  <Button variant="secondary" size="${btnSize}" aria-label="中央揃え"><AlignCenter aria-hidden="true" class="size-4" /></Button>
  <Button variant="secondary" size="${btnSize}" aria-label="右揃え"><AlignRight aria-hidden="true" class="size-4" /></Button>
</ButtonGroup>`,
        };
      }
      if (mode === "split") {
        const triggerSize = size === "sm" ? "icon-sm" : "icon";
        return {
          imports: [
            'import ChevronDown from "@lucide/svelte/icons/chevron-down";',
            'import { Button, ButtonGroup } from "@mkx419/rize-ui/button";',
            'import { Menu, MenuContent, MenuItem, MenuTrigger } from "@mkx419/rize-ui/menu";',
          ].join("\n"),
          markup: `<ButtonGroup aria-label="保存操作">
  <Button variant="primary"${attr("size", size, "md")}>保存する</Button>
  <Menu>
    <MenuTrigger variant="primary" size="${triggerSize}" aria-label="その他の保存方法">
      <ChevronDown aria-hidden="true" class="size-4" />
    </MenuTrigger>
    <MenuContent align="end">
      <MenuItem value="draft">下書きとして保存</MenuItem>
      <MenuItem value="copy">別名で保存</MenuItem>
    </MenuContent>
  </Menu>
</ButtonGroup>`,
        };
      }
      if (mode === "vertical") {
        return `<ButtonGroup orientation="vertical" aria-label="ドキュメント操作">
  <Button variant="secondary"${attr("size", size, "md")}>編集</Button>
  <Button variant="secondary"${attr("size", size, "md")}>複製</Button>
  <Button variant="danger-outline"${attr("size", size, "md")}>削除</Button>
</ButtonGroup>`;
      }
      return `<ButtonGroup aria-label="表示期間">
  <Button variant="secondary"${attr("size", size, "md")}>日</Button>
  <Button variant="secondary"${attr("size", size, "md")}>週</Button>
  <Button variant="secondary"${attr("size", size, "md")}>月</Button>
</ButtonGroup>`;
    },
  },
  "Actions/SegmentedControl": {
    summary: "表示形式の切替など、排他的な少数選択肢を並べるセグメントコントロール。",
    importPath:
      'import { SegmentedControl, SegmentedControlItem } from "@mkx419/rize-ui/segmented-control";',
    uiSdkSlug: "segmented-control",
    template: ({ args }) => ({
      script: 'let value = $state<string | null>("list");',
      markup: `<SegmentedControl aria-label="表示形式"${attr("orientation", args?.orientation, "horizontal")}${attr("disabled", args?.disabled)} bind:value>
  <SegmentedControlItem value="list">リスト</SegmentedControlItem>
  <SegmentedControlItem value="grid">グリッド</SegmentedControlItem>
  <SegmentedControlItem value="board">ボード</SegmentedControlItem>
</SegmentedControl>`,
    }),
  },
  "Actions/Toggle": {
    summary: "オン／オフの押下状態を保持するトグルボタンおよびトグルグループ。",
    importPath: 'import { Toggle, ToggleGroup } from "@mkx419/rize-ui/toggle";',
    uiSdkSlug: "toggle",
    template: ({ args }) => {
      const mode = strArg(args, "mode", "single");
      const size = strArg(args, "size", "md");
      const disabled = boolArg(args, "disabled");
      if (mode === "group") {
        const multiple = boolArg(args, "multiple", true);
        return {
          imports: 'import { Toggle, ToggleGroup } from "@mkx419/rize-ui/toggle";',
          script: multiple
            ? 'let selected = $state<string[]>(["bold"]);'
            : 'let selected = $state<string | null>("bold");',
          markup: `<ToggleGroup aria-label="書式設定"${attr("multiple", multiple)}${attr("disabled", disabled)} bind:value={selected}>
  <Toggle value="bold"${attr("size", size, "md")}>太字</Toggle>
  <Toggle value="italic"${attr("size", size, "md")}>斜体</Toggle>
  <Toggle value="underline"${attr("size", size, "md")}>下線</Toggle>
</ToggleGroup>`,
        };
      }
      const variant = strArg(args, "variant", "outline");
      return {
        imports: 'import { Toggle } from "@mkx419/rize-ui/toggle";',
        script: "let pressed = $state(false);",
        markup: `<Toggle${attr("variant", variant, "default")}${attr("size", size, "md")}${attr("disabled", disabled)} bind:pressed>ピン留め</Toggle>`,
      };
    },
  },
  "Actions/Toolbar": {
    summary: "ボタン・トグル・メニューを単一タブストップと矢印キー移動でまとめるツールバー。",
    importPath:
      'import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from "@mkx419/rize-ui/toolbar";',
    uiSdkSlug: "toolbar",
    template: ({
      args,
    }) => `<Toolbar aria-label="テキスト書式"${attr("orientation", args?.orientation, "horizontal")}${attr("disabled", args?.disabled)}>
  <ToolbarGroup>
    <ToolbarButton>太字</ToolbarButton>
    <ToolbarButton>斜体</ToolbarButton>
  </ToolbarGroup>
  <ToolbarSeparator />
  <ToolbarGroup>
    <ToolbarButton>左揃え</ToolbarButton>
    <ToolbarButton>中央揃え</ToolbarButton>
  </ToolbarGroup>
</Toolbar>`,
  },
  "Data Display/Avatar": {
    summary: "画像とフォールバック表示を切り替えるプロフィール用アバター。",
    importPath: 'import { Avatar, AvatarFallback, AvatarImage } from "@mkx419/rize-ui/avatar";',
    uiSdkSlug: "avatar",
    template: ({ args }) => {
      const mode = strArg(args, "mode", "playground");
      if (mode === "sizes") {
        return {
          imports: 'import { Avatar, AvatarFallback } from "@mkx419/rize-ui/avatar";',
          markup: `<div class="flex items-center gap-4">
  <Avatar size="lg" role="img" aria-label="山田 太郎"><AvatarFallback>山田</AvatarFallback></Avatar>
  <Avatar size="md" role="img" aria-label="佐藤 花子"><AvatarFallback>佐藤</AvatarFallback></Avatar>
  <Avatar size="sm" role="img" aria-label="鈴木 一郎"><AvatarFallback>鈴木</AvatarFallback></Avatar>
</div>`,
        };
      }
      const size = strArg(args, "size", "md");
      const fallback = strArg(args, "fallback", "山田");
      return `<Avatar${attr("size", size, "md")}>
  <AvatarImage src="/avatar.png" alt=${JSON.stringify(fallback)} />
  <AvatarFallback>${fallback}</AvatarFallback>
</Avatar>`;
    },
  },
  "Data Display/Badge": {
    summary:
      "subtle / solid / outline / dot（グレー背景＋ステータスドット）の 4 バリアントを持つバッジ。",
    importPath: 'import { Badge } from "@mkx419/rize-ui/badge";',
    template: ({ args }) => {
      const mode = strArg(args, "mode", "playground");
      if (mode === "dot") {
        return `<div class="flex flex-wrap items-center gap-2">
  <Badge variant="dot" color="neutral">下書き</Badge>
  <Badge variant="dot" color="primary">公開中</Badge>
  <Badge variant="dot" color="success">完了</Badge>
  <Badge variant="dot" color="warning">要確認</Badge>
  <Badge variant="dot" color="danger">エラー</Badge>
</div>`;
      }
      if (mode === "matrix") {
        return `<div class="flex flex-wrap items-center gap-2">
  <Badge variant="subtle" color="primary">公開中</Badge>
  <Badge variant="solid" color="primary">公開中</Badge>
  <Badge variant="outline" color="primary">公開中</Badge>
  <Badge variant="dot" color="primary">公開中</Badge>
</div>`;
      }
      const variant = strArg(args, "variant", "dot");
      const color = strArg(args, "color", "primary");
      const size = strArg(args, "size", "md");
      const dot = boolArg(args, "dot");
      const label = strArg(args, "label", "公開中");
      return `<Badge${attr("variant", variant, "subtle")}${attr("color", color, "neutral")}${attr("size", size, "md")}${attr("dot", dot)}>${label}</Badge>`;
    },
  },
  "Data Display/CodeBlock": {
    summary: "Shiki ハイライト・行番号・ワンクリックコピーを備えたコードブロック。",
    importPath: 'import { CodeBlock } from "@mkx419/rize-ui/code-block";',
    template: ({ args }) => {
      const mode = strArg(args, "mode", "svelte");
      const showLineNumbers = boolArg(args, "showLineNumbers", mode !== "command");
      const showLang = boolArg(args, "showLang", mode !== "command");
      const copyable = boolArg(args, "copyable", true);
      if (mode === "command") {
        return `<CodeBlock
  code="pnpm add @mkx419/rize-ui cn"
  lang="bash"${attr("showLineNumbers", showLineNumbers)}${attr("showLang", showLang)}${copyable ? "" : " copyable={false}"}
/>`;
      }
      return {
        script: 'const code = `<Button variant="primary">保存する</Button>`;',
        markup: `<CodeBlock
  title="src/routes/+page.svelte"
  {code}
  lang="svelte"${attr("showLineNumbers", showLineNumbers)}${attr("showLang", showLang)}${copyable ? "" : " copyable={false}"}
/>`,
      };
    },
  },
  "Data Display/Empty": {
    summary: "検索結果 0 件やデータ未登録時を示すエンプティステート。",
    importPath:
      'import { Empty, EmptyActions, EmptyDescription, EmptyTitle } from "@mkx419/rize-ui/empty";',
    template: () => ({
      imports: [
        'import { Button } from "@mkx419/rize-ui/button";',
        'import { Empty, EmptyActions, EmptyDescription, EmptyTitle } from "@mkx419/rize-ui/empty";',
      ].join("\n"),
      markup: `<Empty>
  <EmptyTitle>該当するプロジェクトがありません</EmptyTitle>
  <EmptyDescription>検索条件を変更するか、新しく作成してください。</EmptyDescription>
  <EmptyActions>
    <Button variant="secondary">条件をリセット</Button>
    <Button variant="primary">新規作成</Button>
  </EmptyActions>
</Empty>`,
    }),
  },
  "Data Display/Kbd": {
    summary: "キーボードショートカットや操作キーを示すインライン表記。",
    importPath: 'import { Kbd } from "@mkx419/rize-ui/kbd";',
    template: `<Kbd>Ctrl</Kbd> + <Kbd>K</Kbd>`,
  },
  "Data Display/Meter": {
    summary: "しきい値（low / high / optimum）表示を備えたメーター。",
    importPath:
      'import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from "@mkx419/rize-ui/meter";',
    uiSdkSlug: "meter",
    template: ({ args }) => {
      const mode = strArg(args, "mode", "single");
      if (mode === "thresholds") {
        return `<Meter value={65} min={0} max={100} low={40} high={80} optimum={20}>
  <MeterLabel>ストレージ使用量</MeterLabel>
  <MeterValue />
  <MeterTrack><MeterIndicator /></MeterTrack>
</Meter>`;
      }
      const value = numArg(args, "value", 68);
      return `<Meter value={${value}} min={0} max={100}>
  <MeterLabel>月間 API 利用枠</MeterLabel>
  <MeterValue />
  <MeterTrack><MeterIndicator /></MeterTrack>
</Meter>`;
    },
  },
  "Data Display/Skeleton": {
    summary: "読み込み中のプレースホルダーを示すスケルトン。",
    importPath: 'import { Skeleton } from "@mkx419/rize-ui/skeleton";',
    template: `<div class="flex items-center gap-4">
  <Skeleton class="size-12 rounded-full" />
  <div class="flex flex-1 flex-col gap-2">
    <Skeleton class="h-4 w-3/4" />
    <Skeleton class="h-3.5 w-1/2" />
  </div>
</div>`,
  },
  "Data Display/Table": {
    summary: "横スクロールラッパーと明確な罫線を備えたデータテーブル。",
    importPath:
      'import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@mkx419/rize-ui/table";',
    template: `<Table>
  <TableHeader>
    <TableRow>
      <TableHead>請求番号</TableHead>
      <TableHead>項目名</TableHead>
      <TableHead>ステータス</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>INV-001</TableCell>
      <TableCell>Pro プラン年間契約</TableCell>
      <TableCell>完了</TableCell>
    </TableRow>
  </TableBody>
</Table>`,
  },
  "Data Display/Timeline": {
    summary: "進捗履歴やイベントを時系列に表示するタイムライン。",
    importPath:
      'import { Timeline, TimelineConnector, TimelineDescription, TimelineItem, TimelineMarker, TimelineTime, TimelineTitle } from "@mkx419/rize-ui/timeline";',
    uiSdkSlug: "timeline",
    template: `<Timeline aria-label="注文・配送履歴">
  <TimelineItem status="complete">
    <TimelineMarker />
    <TimelineConnector />
    <TimelineTime>2026年4月1日 09:15</TimelineTime>
    <TimelineTitle>注文を受付</TimelineTitle>
    <TimelineDescription>注文番号 #2026-04128 を発行しました。</TimelineDescription>
  </TimelineItem>
  <TimelineItem status="current">
    <TimelineMarker />
    <TimelineTime>2026年4月2日 10:00</TimelineTime>
    <TimelineTitle>商品の発送準備中</TimelineTitle>
  </TimelineItem>
</Timeline>`,
  },
  "Data Display/Tree": {
    summary: "階層構造をキーボード操作で展開・選択できるツリービュー。",
    importPath: 'import { Tree, TreeGroup, TreeItem, TreeItemLabel } from "@mkx419/rize-ui/tree";',
    uiSdkSlug: "tree",
    template: () => ({
      script: 'let value = $state<string | null>("button");',
      markup: `<Tree aria-label="プロジェクト構成" defaultExpanded={["src"]} bind:value>
  <TreeItem value="src">
    <TreeItemLabel>src</TreeItemLabel>
    <TreeGroup>
      <TreeItem value="button">
        <TreeItemLabel>Button.svelte</TreeItemLabel>
      </TreeItem>
    </TreeGroup>
  </TreeItem>
</Tree>`,
    }),
  },
  "Feedback/Alert": {
    summary: "info / success / warning / danger / neutral の状態通知アラート。",
    importPath: 'import { Alert, AlertDescription, AlertTitle } from "@mkx419/rize-ui/alert";',
    template: ({ args }) => {
      const mode = strArg(args, "mode", "playground");
      const variant = strArg(args, "variant", "outline");
      if (mode === "all") {
        return `<div class="flex flex-col gap-3">
  <Alert variant="${variant}" color="info">
    <AlertTitle>お知らせ</AlertTitle>
    <AlertDescription>システムメンテナンスを予定しています。</AlertDescription>
  </Alert>
  <Alert variant="${variant}" color="success">
    <AlertTitle>完了</AlertTitle>
    <AlertDescription>設定の変更が正常に保存されました。</AlertDescription>
  </Alert>
  <Alert variant="${variant}" color="warning">
    <AlertTitle>ご注意</AlertTitle>
    <AlertDescription>ストレージ容量の上限が近づいています。</AlertDescription>
  </Alert>
  <Alert variant="${variant}" color="danger">
    <AlertTitle>エラー</AlertTitle>
    <AlertDescription>入力内容を確認のうえ再送信してください。</AlertDescription>
  </Alert>
</div>`;
      }
      const color = strArg(args, "color", "info");
      const title = strArg(args, "title", "システムメンテナンスのお知らせ");
      const description = strArg(
        args,
        "description",
        "12月28日（日）2:00〜5:00 の間、一部機能を一時停止します。",
      );
      return `<Alert${attr("variant", variant)}${attr("color", color)}>
  <AlertTitle>${title}</AlertTitle>
  <AlertDescription>${description}</AlertDescription>
</Alert>`;
    },
  },
  "Feedback/Progress": {
    summary: "確定値・不確定状態に対応するプログレスバー。",
    importPath:
      'import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from "@mkx419/rize-ui/progress";',
    uiSdkSlug: "progress",
    template: ({ args }) => {
      const indeterminate = boolArg(args, "indeterminate");
      if (indeterminate) {
        return {
          imports:
            'import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack } from "@mkx419/rize-ui/progress";',
          markup: `<Progress value={null}>
  <ProgressLabel>サーバーへ接続中...</ProgressLabel>
  <ProgressTrack><ProgressIndicator /></ProgressTrack>
</Progress>`,
        };
      }
      const value = numArg(args, "value", 65);
      return `<Progress value={${value}}>
  <ProgressLabel>ファイルアップロード進捗</ProgressLabel>
  <ProgressValue />
  <ProgressTrack><ProgressIndicator /></ProgressTrack>
</Progress>`;
    },
  },
  "Feedback/Spinner": {
    summary: "処理中を示すアクセシブルなローディングスピナー。",
    importPath: 'import { Spinner } from "@mkx419/rize-ui/spinner";',
    template: ({ args }) => {
      const mode = strArg(args, "mode", "all");
      if (mode === "all") {
        return `<div class="flex items-center gap-4">
  <Spinner size="sm" />
  <Spinner size="md" />
  <Spinner size="lg" />
</div>`;
      }
      return `<Spinner${attr("size", args?.size, "md")} />`;
    },
  },
  "Feedback/Toast": {
    summary: "ルートに <Toaster /> を配置し toast() 関数で呼び出す通知システム。",
    importPath: [
      'import { Button } from "@mkx419/rize-ui/button";',
      'import { Toaster, toast } from "@mkx419/rize-ui/toast";',
    ].join("\n"),
    uiSdkSlug: "toast",
    template: `<Toaster />
<Button variant="primary" onclick={() => toast.success("保存しました")}>
  通知を表示
</Button>`,
  },
  "Forms/Autocomplete": {
    summary: "自由入力を許容しながら候補をサジェストするオートコンプリート。",
    importPath:
      'import { Autocomplete, AutocompleteContent, AutocompleteEmpty, AutocompleteInput, AutocompleteItem, AutocompleteLabel, AutocompleteList } from "@mkx419/rize-ui/autocomplete";',
    uiSdkSlug: "autocomplete",
    template: ({ args }) => ({
      script: [
        'let value = $state("");',
        'const suggestions = ["プロジェクト設定", "メンバーを招待", "API キー管理"];',
      ].join("\n"),
      markup: `<Autocomplete bind:value${attr("disabled", args?.disabled)}>
  <AutocompleteLabel>機能や設定を検索</AutocompleteLabel>
  <AutocompleteInput placeholder="例: プロジェクト、API…" />
  <AutocompleteContent>
    <AutocompleteEmpty>一致する候補がありません</AutocompleteEmpty>
    <AutocompleteList>
      {#each suggestions as item (item)}
        <AutocompleteItem value={item}>{item}</AutocompleteItem>
      {/each}
    </AutocompleteList>
  </AutocompleteContent>
</Autocomplete>`,
    }),
  },
  "Forms/Calendar": {
    summary: 'locale="ja-JP" デフォルトで単一・複数・範囲選択に対応するカレンダー。',
    importPath: 'import { Calendar, type CalendarValue } from "@mkx419/rize-ui/calendar";',
    uiSdkSlug: "calendar",
    template: ({ args }) => ({
      script: "let value = $state<CalendarValue>(null);",
      markup: `<Calendar aria-label="予約日カレンダー"${attr("mode", args?.mode, "single")}${attr("disabled", args?.disabled)} bind:value />`,
    }),
  },
  "Forms/Checkbox": {
    summary: "単体およびグループ選択・不確定状態に対応するチェックボックス。",
    importPath: [
      'import { Checkbox } from "@mkx419/rize-ui/checkbox";',
      'import { Label } from "@mkx419/rize-ui/label";',
    ].join("\n"),
    uiSdkSlug: "checkbox",
    template: ({ args }) => {
      const mode = strArg(args, "mode", "single");
      const size = strArg(args, "size", "md");
      const disabled = boolArg(args, "disabled");
      if (mode === "group") {
        return {
          imports: [
            'import { Checkbox, CheckboxGroup } from "@mkx419/rize-ui/checkbox";',
            'import { Label } from "@mkx419/rize-ui/label";',
          ].join("\n"),
          script: [
            'let selected = $state<string[]>(["status"]);',
            'const allValues = ["status", "deadline", "news"];',
          ].join("\n"),
          markup: `<CheckboxGroup aria-label="通知設定" bind:value={selected} {allValues}${attr("disabled", disabled)}>
  <Label><Checkbox parent${attr("size", size, "md")} />すべて選択</Label>
  <Label><Checkbox value="status"${attr("size", size, "md")} />コメントとメンション</Label>
  <Label><Checkbox value="deadline"${attr("size", size, "md")} />期限リマインダー</Label>
  <Label><Checkbox value="news"${attr("size", size, "md")} />プロダクトの更新情報</Label>
</CheckboxGroup>`,
        };
      }
      return {
        script: "let checked = $state(true);",
        markup: `<Label>
  <Checkbox${attr("size", size, "md")}${attr("disabled", disabled)} bind:checked />
  利用規約に同意する
</Label>`,
      };
    },
  },
  "Forms/ColorPicker": {
    summary: "スペクトル領域・スライダー・テキスト入力を備えたカラーピッカー。",
    importPath:
      'import { ColorPicker, ColorPickerArea, ColorPickerInput, ColorPickerSlider, ColorPickerSwatch } from "@mkx419/rize-ui/color-picker";',
    uiSdkSlug: "color-picker",
    template: ({ args }) => ({
      script: 'let value = $state("#0052cc");',
      markup: `<ColorPicker aria-label="テーマカラー選択" bind:value${attr("disabled", args?.disabled)}>
  <ColorPickerArea />
  <ColorPickerSlider channel="hue" aria-label="色相" />
  <div class="flex items-center gap-2">
    <ColorPickerSwatch />
    <ColorPickerInput aria-label="カラーコード" />
  </div>
</ColorPicker>`,
    }),
  },
  "Forms/Combobox": {
    summary: "検索フィルタ付きで単一・複数選択（チップ表示対応）を行えるコンボボックス。",
    importPath:
      'import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxLabel, ComboboxList } from "@mkx419/rize-ui/combobox";',
    uiSdkSlug: "combobox",
    template: ({ args }) => {
      const multiple = boolArg(args, "multiple");
      const disabled = boolArg(args, "disabled");
      const itemsDef = `const items = [
  { value: "tokyo", label: "東京都" },
  { value: "osaka", label: "大阪府" },
  { value: "fukuoka", label: "福岡県" },
];`;
      if (multiple) {
        return {
          imports:
            'import { Combobox, ComboboxChip, ComboboxChips, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxLabel, ComboboxList } from "@mkx419/rize-ui/combobox";',
          script: `let value = $state<string[]>(["tokyo", "osaka"]);\n${itemsDef}`,
          markup: `<Combobox multiple {items} bind:value${attr("disabled", disabled)}>
  <ComboboxLabel>都道府県（複数選択）</ComboboxLabel>
  <ComboboxChips>
    {#each value as code (code)}
      <ComboboxChip value={code}>
        {items.find((p) => p.value === code)?.label ?? code}
      </ComboboxChip>
    {/each}
    <ComboboxInput placeholder="追加検索…" />
  </ComboboxChips>
  <ComboboxContent>
    <ComboboxEmpty>一致する候補がありません</ComboboxEmpty>
    <ComboboxList>
      {#each items as item (item.value)}
        <ComboboxItem value={item.value}>{item.label}</ComboboxItem>
      {/each}
    </ComboboxList>
  </ComboboxContent>
</Combobox>`,
        };
      }
      return {
        script: `let value = $state<string | null>("tokyo");\n${itemsDef}`,
        markup: `<Combobox {items} bind:value${attr("disabled", disabled)}>
  <ComboboxLabel>都道府県</ComboboxLabel>
  <ComboboxInput placeholder="都道府県名で検索…" />
  <ComboboxContent>
    <ComboboxEmpty>一致する候補がありません</ComboboxEmpty>
    <ComboboxList>
      {#each items as item (item.value)}
        <ComboboxItem value={item.value}>{item.label}</ComboboxItem>
      {/each}
    </ComboboxList>
  </ComboboxContent>
</Combobox>`,
      };
    },
  },
  "Forms/DateInput": {
    summary: 'locale="ja-JP"（YYYY/MM/DD）デフォルトのセグメント日付入力。',
    importPath: 'import { DateInput } from "@mkx419/rize-ui/date-input";',
    uiSdkSlug: "date-input",
    template: ({ args }) => ({
      script: 'let value = $state<string | null>("2026-04-01");',
      markup: `<DateInput aria-label="公開予定日" bind:value${attr("disabled", args?.disabled)} />`,
    }),
  },
  "Forms/DatePicker": {
    summary: "テキスト入力とカレンダーポップオーバーを組み合わせた日付ピッカー。",
    importPath: 'import { DatePicker, type DatePickerValue } from "@mkx419/rize-ui/date-picker";',
    uiSdkSlug: "date-picker",
    template: ({ args }) => ({
      script: "let value = $state<DatePickerValue>(null);",
      markup: `<DatePicker inputLabel="予約日" showHint bind:value${attr("disabled", args?.disabled)} />`,
    }),
  },
  "Forms/Field": {
    summary: "ラベル・必須/任意表示・補足文・バリデーションエラーを関連付けるフィールドラッパー。",
    importPath: [
      'import { Field, FieldDescription, FieldError, FieldLabel } from "@mkx419/rize-ui/field";',
      'import { Input } from "@mkx419/rize-ui/input";',
    ].join("\n"),
    uiSdkSlug: "field",
    template: ({ args }) => {
      const mode = strArg(args, "mode", "default");
      const requirement = strArg(args, "requirement", "required");
      const disabled = boolArg(args, "disabled");
      if (mode === "fieldset") {
        return {
          imports: [
            'import { Field, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@mkx419/rize-ui/field";',
            'import { Input } from "@mkx419/rize-ui/input";',
          ].join("\n"),
          markup: `<FieldSet${attr("disabled", disabled)}>
  <FieldLegend>配送先住所</FieldLegend>
  <FieldDescription>商品の配送先住所を入力してください。</FieldDescription>
  <FieldGroup>
    <Field name="postal">
      <FieldLabel requirement="required">郵便番号</FieldLabel>
      <Input placeholder="100-0001" required />
    </Field>
    <Field name="address">
      <FieldLabel requirement="required">都道府県・市区町村</FieldLabel>
      <Input placeholder="東京都渋谷区..." required />
    </Field>
  </FieldGroup>
</FieldSet>`,
        };
      }
      if (mode === "invalid") {
        return `<Field name="email" invalid${attr("disabled", disabled)}>
  <FieldLabel${attr("requirement", requirement)}>メールアドレス</FieldLabel>
  <Input type="email" defaultValue="invalid-address" required />
  <FieldDescription>ログインや通知メールの送信に使用します。</FieldDescription>
  <FieldError match>正しいメールアドレス形式で入力してください。</FieldError>
</Field>`;
      }
      return `<Field name="username"${attr("disabled", disabled)}>
  <FieldLabel${attr("requirement", requirement)}>表示名</FieldLabel>
  <Input placeholder="例：山田 太郎"${requirement === "required" ? " required" : ""} />
  <FieldDescription>チームメンバーに表示される名前を入力してください。</FieldDescription>
  <FieldError />
</Field>`;
    },
  },
  "Forms/FileInput": {
    summary: "ドラッグ＆ドロップ対応のドロップゾーンとファイル一覧を備えたファイル入力。",
    importPath:
      'import { FileInput, FileInputDropzone, FileInputItem, FileInputList, FileInputTrigger } from "@mkx419/rize-ui/file-input";',
    uiSdkSlug: "file-input",
    template: ({ args }) => ({
      script: "let files = $state<File[]>([]);",
      markup: `<FileInput aria-label="添付ファイルのアップロード" accept="image/*,.pdf"${attr("multiple", args?.multiple)}${attr("disabled", args?.disabled)} bind:value={files}>
  <FileInputDropzone>
    <p>ファイルをここにドロップ</p>
    <FileInputTrigger>ファイルを選択</FileInputTrigger>
  </FileInputDropzone>
  <FileInputList>
    {#each files as file, index (file.name + file.size)}
      <FileInputItem {file} {index} />
    {/each}
  </FileInputList>
</FileInput>`,
    }),
  },
  "Forms/Input": {
    summary: "テキスト入力、InputGroup（前後アドオン）、InputClear を提供します。",
    importPath: 'import { Input } from "@mkx419/rize-ui/input";',
    uiSdkSlug: "input",
    template: ({ args }) => {
      const mode = strArg(args, "mode", "playground");
      if (mode === "group") {
        return {
          imports: 'import { Input, InputClear, InputGroup } from "@mkx419/rize-ui/input";',
          script: 'let query = $state("rize-ui");',
          markup: `<InputGroup>
  <span class="text-neutral-fg-muted">https://</span>
  <Input bind:value={query} aria-label="ドメイン" placeholder="example.com" />
  <InputClear aria-label="入力をクリア" />
</InputGroup>`,
        };
      }
      if (mode === "sizes") {
        return `<div class="flex flex-col gap-3">
  <Input size="lg" aria-label="Large" placeholder="Large (lg)" />
  <Input size="md" aria-label="Medium" placeholder="Medium (md)" />
  <Input size="sm" aria-label="Small" placeholder="Small (sm)" />
</div>`;
      }
      const size = strArg(args, "size", "md");
      const disabled = boolArg(args, "disabled");
      const readonly = boolArg(args, "readonly");
      const placeholder = strArg(args, "placeholder", "テキストを入力...");
      return {
        script: 'let value = $state("");',
        markup: `<Input aria-label="入力フィールド" bind:value${attr("size", size, "md")}${attr("disabled", disabled)}${attr("readonly", readonly)} placeholder=${JSON.stringify(placeholder)} />`,
      };
    },
  },
  "Forms/Label": {
    summary: "Checkbox / Radio / Switch などのコントロールと組み合わせるインラインラベル。",
    importPath: [
      'import { Checkbox } from "@mkx419/rize-ui/checkbox";',
      'import { Label } from "@mkx419/rize-ui/label";',
    ].join("\n"),
    uiSdkSlug: "label",
    template: `<Label>
  <Checkbox defaultChecked />
  利用規約に同意する
</Label>`,
  },
  "Forms/Listbox": {
    summary: "インライン表示のままキーボードで単一・複数選択できるリストボックス。",
    importPath: 'import { Listbox, ListboxItem } from "@mkx419/rize-ui/listbox";',
    uiSdkSlug: "listbox",
    template: ({ args }) => {
      const multiple = boolArg(args, "multiple");
      const disabled = boolArg(args, "disabled");
      if (multiple) {
        return {
          imports:
            'import { Listbox, ListboxGroup, ListboxGroupLabel, ListboxItem } from "@mkx419/rize-ui/listbox";',
          script: 'let value = $state<string[]>(["email", "push"]);',
          markup: `<Listbox aria-label="通知チャンネル" multiple bind:value${attr("disabled", disabled)}>
  <ListboxGroup>
    <ListboxGroupLabel>オンライン通知</ListboxGroupLabel>
    <ListboxItem value="email">メール通知</ListboxItem>
    <ListboxItem value="push">プッシュ通知</ListboxItem>
    <ListboxItem value="sms">SMS 通知</ListboxItem>
  </ListboxGroup>
</Listbox>`,
        };
      }
      return {
        script: 'let value = $state<string | null>("email");',
        markup: `<Listbox aria-label="優先通知方法" bind:value${attr("disabled", disabled)}>
  <ListboxItem value="email">メール通知</ListboxItem>
  <ListboxItem value="push">プッシュ通知</ListboxItem>
  <ListboxItem value="sms">SMS 通知</ListboxItem>
</Listbox>`,
      };
    },
  },
  "Forms/NumberInput": {
    summary: 'locale="ja-JP" と増減ステッパーを備えた数値入力。',
    importPath:
      'import { NumberInput, NumberInputControl, NumberInputDecrement, NumberInputGroup, NumberInputIncrement } from "@mkx419/rize-ui/number-input";',
    uiSdkSlug: "number-input",
    template: ({ args }) => ({
      script: "let value = $state<number | null>(2);",
      markup: `<NumberInput min={1} max={20}${attr("step", args?.step, 1)}${attr("disabled", args?.disabled)} bind:value>
  <NumberInputGroup>
    <NumberInputDecrement />
    <NumberInputControl aria-label="数量" />
    <NumberInputIncrement />
  </NumberInputGroup>
</NumberInput>`,
    }),
  },
  "Forms/OTPInput": {
    summary: "1 桁ずつフォーカス移動・ペースト分割に対応するワンタイムコード入力。",
    importPath:
      'import { OTPInput, OTPInputGroup, OTPInputSeparator, OTPInputSlot } from "@mkx419/rize-ui/otp-input";',
    uiSdkSlug: "otp-input",
    template: ({ args }) => ({
      script: 'let value = $state("");',
      markup: `<OTPInput aria-label="確認コード" length={6} bind:value${attr("disabled", args?.disabled)}>
  <OTPInputGroup>
    <OTPInputSlot index={0} />
    <OTPInputSlot index={1} />
    <OTPInputSlot index={2} />
  </OTPInputGroup>
  <OTPInputSeparator />
  <OTPInputGroup>
    <OTPInputSlot index={3} />
    <OTPInputSlot index={4} />
    <OTPInputSlot index={5} />
  </OTPInputGroup>
</OTPInput>`,
    }),
  },
  "Forms/PasswordInput": {
    summary: "表示／非表示トグルを内蔵したパスワード入力。",
    importPath:
      'import { PasswordInput, PasswordInputControl, PasswordInputToggle } from "@mkx419/rize-ui/password-input";',
    uiSdkSlug: "password-input",
    template: ({ args }) => ({
      script: 'let value = $state("");',
      markup: `<PasswordInput bind:value${attr("disabled", args?.disabled)}>
  <PasswordInputControl aria-label="パスワード" placeholder="8文字以上の英数字" />
  <PasswordInputToggle />
</PasswordInput>`,
    }),
  },
  "Forms/Radio": {
    summary: "矢印キー移動とフォーム送信に対応するラジオボタン＆グループ。",
    importPath: [
      'import { Label } from "@mkx419/rize-ui/label";',
      'import { Radio, RadioGroup } from "@mkx419/rize-ui/radio";',
    ].join("\n"),
    uiSdkSlug: "radio",
    template: ({ args }) => {
      const size = strArg(args, "size", "md");
      return {
        script: 'let value = $state<string | null>("email");',
        markup: `<RadioGroup aria-label="希望連絡方法"${attr("orientation", args?.orientation, "vertical")}${attr("disabled", args?.disabled)} bind:value>
  <Label><Radio value="email"${attr("size", size, "md")} />メール</Label>
  <Label><Radio value="phone"${attr("size", size, "md")} />電話</Label>
  <Label><Radio value="chat"${attr("size", size, "md")} />チャット</Label>
</RadioGroup>`,
      };
    },
  },
  "Forms/Rating": {
    summary: "整数・半星評価（step={0.5}）とキーボード操作に対応するレーティング。",
    importPath: 'import { Rating } from "@mkx419/rize-ui/rating";',
    uiSdkSlug: "rating",
    template: ({ args }) => {
      const step = numArg(args, "step", 1);
      const initial = step === 0.5 ? 3.5 : 3;
      return {
        script: `let value = $state<number | null>(${initial});`,
        markup: `<Rating aria-label="サービス満足度" max={5}${attr("size", args?.size, "md")}${attr("step", step, 1)}${attr("disabled", args?.disabled)} bind:value />`,
      };
    },
  },
  "Forms/Select": {
    summary: "ポップアップリストから値を選ぶアクセシブルなセレクト。",
    importPath:
      'import { Select, SelectContent, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@mkx419/rize-ui/select";',
    uiSdkSlug: "select",
    template: ({ args }) => {
      const mode = strArg(args, "mode", "basic");
      const size = strArg(args, "size", "md");
      const disabled = boolArg(args, "disabled");
      if (mode === "grouped") {
        return {
          imports:
            'import { Select, SelectContent, SelectGroup, SelectGroupLabel, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue, type ListData } from "@mkx419/rize-ui/select";',
          script: `const items: ListData = [
  { type: "group", label: "チャット連携", items: [{ value: "slack", label: "Slack" }, { value: "discord", label: "Discord" }] },
  { type: "separator" },
  { type: "group", label: "メール・その他", items: [{ value: "email", label: "メール通知" }, { value: "webhook", label: "Webhook" }] },
];`,
          markup: `<Select {items} placeholder="通知先を選択してください"${attr("disabled", disabled)}>
  <SelectLabel>通知チャンネル</SelectLabel>
  <SelectTrigger${attr("size", size, "md")}><SelectValue /></SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectGroupLabel>チャット連携</SelectGroupLabel>
      <SelectItem value="slack">Slack</SelectItem>
      <SelectItem value="discord">Discord</SelectItem>
    </SelectGroup>
    <SelectSeparator />
    <SelectGroup>
      <SelectGroupLabel>メール・その他</SelectGroupLabel>
      <SelectItem value="email">メール通知</SelectItem>
      <SelectItem value="webhook">Webhook</SelectItem>
    </SelectGroup>
  </SelectContent>
</Select>`,
        };
      }
      return {
        script: `let value = $state<string | null>("general");
const items = [
  { value: "general", label: "一般のお問い合わせ" },
  { value: "account", label: "アカウント・認証" },
  { value: "billing", label: "プラン・お支払い" },
];`,
        markup: `<Select {items} bind:value placeholder="区分を選択"${attr("disabled", disabled)}>
  <SelectLabel>お問い合わせ区分</SelectLabel>
  <SelectTrigger${attr("size", size, "md")}><SelectValue /></SelectTrigger>
  <SelectContent>
    {#each items as item (item.value)}
      <SelectItem value={item.value}>{item.label}</SelectItem>
    {/each}
  </SelectContent>
</Select>`,
      };
    },
  },
  "Forms/Slider": {
    summary: "単一値・範囲選択・キーボード操作に対応するスライダー。",
    importPath:
      'import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack, SliderValue } from "@mkx419/rize-ui/slider";',
    uiSdkSlug: "slider",
    template: ({ args }) => {
      const mode = strArg(args, "mode", "single");
      const disabled = boolArg(args, "disabled");
      if (mode === "range") {
        return {
          script: "let value = $state([25, 75]);",
          markup: `<Slider bind:value min={0} max={100} step={5}${attr("disabled", disabled)}>
  <SliderValue />
  <SliderControl>
    <SliderTrack>
      <SliderIndicator />
      <SliderThumb index={0} aria-label="最小値" />
      <SliderThumb index={1} aria-label="最大値" />
    </SliderTrack>
  </SliderControl>
</Slider>`,
        };
      }
      if (mode === "vertical") {
        return {
          imports:
            'import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack } from "@mkx419/rize-ui/slider";',
          markup: `<Slider orientation="vertical" defaultValue={50}${attr("disabled", disabled)}>
  <SliderControl>
    <SliderTrack>
      <SliderIndicator />
      <SliderThumb aria-label="音量" />
    </SliderTrack>
  </SliderControl>
</Slider>`,
        };
      }
      return {
        script: "let value = $state(60);",
        markup: `<Slider bind:value min={0} max={100} step={5}${attr("disabled", disabled)}>
  <SliderValue />
  <SliderControl>
    <SliderTrack>
      <SliderIndicator />
      <SliderThumb aria-label="優先度" />
    </SliderTrack>
  </SliderControl>
</Slider>`,
      };
    },
  },
  "Forms/Switch": {
    summary: "設定の有効／無効を切り替えるスイッチ。",
    importPath: [
      'import { Label } from "@mkx419/rize-ui/label";',
      'import { Switch } from "@mkx419/rize-ui/switch";',
    ].join("\n"),
    uiSdkSlug: "switch",
    template: ({ args }) => {
      const mode = strArg(args, "mode", "playground");
      if (mode === "sizes") {
        return `<div class="flex flex-col gap-3">
  <Label><Switch size="lg" defaultChecked />大 (lg)</Label>
  <Label><Switch size="md" defaultChecked />中 (md)</Label>
  <Label><Switch size="sm" defaultChecked />小 (sm)</Label>
</div>`;
      }
      return {
        script: "let checked = $state(true);",
        markup: `<Label>
  <Switch${attr("size", args?.size, "md")}${attr("disabled", args?.disabled)} bind:checked />
  自動一時保存を有効にする
</Label>`,
      };
    },
  },
  "Forms/Textarea": {
    summary: "autoResize やバリデーション状態に対応する複数行テキスト入力。",
    importPath: 'import { Textarea } from "@mkx419/rize-ui/textarea";',
    uiSdkSlug: "textarea",
    template: ({ args }) => ({
      script: 'let value = $state("");',
      markup: `<Textarea aria-label="メッセージ"${attr("size", args?.size, "md")}${attr("autoResize", boolArg(args, "autoResize", true))}${attr("disabled", args?.disabled)} bind:value placeholder=${JSON.stringify(strArg(args, "placeholder", "複数行のメッセージを入力してください..."))} />`,
    }),
  },
  "Forms/TimeInput": {
    summary: 'locale="ja-JP"・24 時間表記デフォルトのセグメント時刻入力。',
    importPath: 'import { TimeInput } from "@mkx419/rize-ui/time-input";',
    uiSdkSlug: "time-input",
    template: ({ args }) => ({
      script: 'let value = $state<string | null>("14:30");',
      markup: `<TimeInput aria-label="開始時刻" bind:value${attr("disabled", args?.disabled)} />`,
    }),
  },
  "Layout/AspectRatio": {
    summary: "メディアやプレースホルダーを指定のアスペクト比で保つコンテナ。",
    importPath: 'import { AspectRatio } from "@mkx419/rize-ui/aspect-ratio";',
    template: ({ args }) => {
      const ratio = numArg(args, "ratio", 16 / 9);
      const ratioExpr = Math.abs(ratio - 16 / 9) < 0.01 ? "16 / 9" : String(ratio);
      return `<AspectRatio ratio={${ratioExpr}} class="rounded-sm border border-neutral-border">
  <img src="/cover.png" alt="" class="size-full object-cover" />
</AspectRatio>`;
    },
  },
  "Layout/Card": {
    summary: "ヘッダー・本文・フッターを構造化するフラットなサーフェスカード。",
    importPath:
      'import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@mkx419/rize-ui/card";',
    template: ({ args }) => ({
      imports: [
        'import { Button } from "@mkx419/rize-ui/button";',
        'import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@mkx419/rize-ui/card";',
      ].join("\n"),
      markup: `<Card${attr("elevation", args?.elevation, "flat")}>
  <CardHeader>
    <CardTitle>ワークスペースのプラン変更</CardTitle>
    <CardDescription>チーム規模に合わせていつでもプランを切り替えられます。</CardDescription>
  </CardHeader>
  <CardContent>本文テキスト</CardContent>
  <CardFooter>
    <Button variant="secondary" size="sm">詳細を見る</Button>
    <Button variant="primary" size="sm">プランを変更</Button>
  </CardFooter>
</Card>`,
    }),
  },
  "Layout/Collapsible": {
    summary: "単一セクションを開閉するコラプシブルパネル。",
    importPath:
      'import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@mkx419/rize-ui/collapsible";',
    uiSdkSlug: "collapsible",
    template: ({
      args,
    }) => `<Collapsible${attr("defaultOpen", args?.defaultOpen)}${attr("disabled", args?.disabled)}>
  <CollapsibleTrigger>詳細を表示</CollapsibleTrigger>
  <CollapsiblePanel>展開コンテンツ</CollapsiblePanel>
</Collapsible>`,
  },
  "Layout/Resizable": {
    summary: "ポインター・キーボード双方で領域比率を変更できるリサイズパネル。",
    importPath:
      'import { Resizable, ResizableHandle, ResizablePanel } from "@mkx419/rize-ui/resizable";',
    uiSdkSlug: "resizable",
    template: ({ args }) => {
      const withHandle = boolArg(args, "withHandle", true);
      return `<Resizable${attr("orientation", args?.orientation, "horizontal")}>
  <ResizablePanel defaultSize={40} minSize={20}>サイドパネル</ResizablePanel>
  <ResizableHandle aria-label="パネルサイズを変更"${withHandle ? " withHandle" : ""} />
  <ResizablePanel defaultSize={60} minSize={25}>メインコンテンツ領域</ResizablePanel>
</Resizable>`;
    },
  },
  "Layout/ScrollArea": {
    summary: "ネイティブスクロールにカスタムスクロールバーを添えるスクロール領域。",
    importPath:
      'import { ScrollArea, ScrollAreaContent, ScrollAreaScrollbar, ScrollAreaViewport } from "@mkx419/rize-ui/scroll-area";',
    uiSdkSlug: "scroll-area",
    template: `<ScrollArea class="h-64 w-72 rounded-sm border border-neutral-border">
  <ScrollAreaViewport class="p-4">
    <ScrollAreaContent>...</ScrollAreaContent>
  </ScrollAreaViewport>
  <ScrollAreaScrollbar orientation="vertical" />
</ScrollArea>`,
  },
  "Layout/Separator": {
    summary: "水平・垂直の 1px 区切り線（アクセシビリティ属性対応）。",
    importPath: 'import { Separator } from "@mkx419/rize-ui/separator";',
    uiSdkSlug: "separator",
    template: `<Separator orientation="horizontal" />`,
  },
  "Navigation/Accordion": {
    summary: "見出しトリガーで複数セクションを開閉できるアコーディオン。",
    importPath:
      'import { Accordion, AccordionItem, AccordionPanel, AccordionTrigger } from "@mkx419/rize-ui/accordion";',
    uiSdkSlug: "accordion",
    template: ({
      args,
    }) => `<Accordion aria-label="よくある質問"${attr("multiple", args?.multiple)} defaultValue={["faq-1"]}>
  <AccordionItem value="faq-1">
    <AccordionTrigger>プランはいつでも変更できますか？</AccordionTrigger>
    <AccordionPanel>はい、管理画面の請求設定からいつでも変更できます。</AccordionPanel>
  </AccordionItem>
</Accordion>`,
  },
  "Navigation/Breadcrumb": {
    summary: "現在位置の階層を示すパンくずリスト。",
    importPath:
      'import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@mkx419/rize-ui/breadcrumb";',
    template: `<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="/">ホーム</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbLink href="/projects">プロジェクト</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbPage>カラー設定</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,
  },
  "Navigation/Carousel": {
    summary: "スワイプ・ボタン・インジケータに対応するカルーセル。",
    importPath:
      'import { Carousel, CarouselContent, CarouselIndicator, CarouselIndicatorGroup, CarouselItem, CarouselNext, CarouselPrevious, CarouselViewport } from "@mkx419/rize-ui/carousel";',
    uiSdkSlug: "carousel",
    template: ({ args }) => `<Carousel aria-label="機能紹介スライド"${attr("loop", args?.loop)}>
  <CarouselViewport>
    <CarouselContent>
      <CarouselItem index={0}>スライド 1</CarouselItem>
      <CarouselItem index={1}>スライド 2</CarouselItem>
    </CarouselContent>
  </CarouselViewport>
  <CarouselPrevious />
  <CarouselNext />
  <CarouselIndicatorGroup>
    <CarouselIndicator index={0} />
    <CarouselIndicator index={1} />
  </CarouselIndicatorGroup>
</Carousel>`,
  },
  "Navigation/Menubar": {
    summary: "複数メニューを水平に連結し矢印キーで横断できるメニューバー。",
    importPath: [
      'import { Menu, MenuContent, MenuItem, MenuTrigger } from "@mkx419/rize-ui/menu";',
      'import { Menubar } from "@mkx419/rize-ui/menubar";',
    ].join("\n"),
    uiSdkSlug: "menubar",
    template: `<Menubar aria-label="アプリケーションメニュー">
  <Menu>
    <MenuTrigger>ファイル</MenuTrigger>
    <MenuContent>
      <MenuItem>新規作成</MenuItem>
      <MenuItem>保存</MenuItem>
    </MenuContent>
  </Menu>
</Menubar>`,
  },
  "Navigation/NavigationMenu": {
    summary: "サイトナビゲーションと展開パネルを管理するナビゲーションメニュー。",
    importPath:
      'import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@mkx419/rize-ui/navigation-menu";',
    uiSdkSlug: "navigation-menu",
    template: `<NavigationMenu aria-label="サイトナビゲーション">
  <NavigationMenuList>
    <NavigationMenuItem value="products">
      <NavigationMenuTrigger>プロダクト</NavigationMenuTrigger>
      <NavigationMenuContent>
        <NavigationMenuLink href="/workspace">ワークスペース</NavigationMenuLink>
      </NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink href="/pricing">料金プラン</NavigationMenuLink>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>`,
  },
  "Navigation/Pagination": {
    summary: "ページ番号・前後移動・省略記号を備えたページネーション。",
    importPath:
      'import { Pagination, PaginationEllipsis, PaginationItem, PaginationLink, PaginationList, PaginationNext, PaginationPrevious } from "@mkx419/rize-ui/pagination";',
    uiSdkSlug: "pagination",
    template: ({ args }) => {
      const pageCount = numArg(args, "pageCount", 10);
      return {
        script: "let page = $state(1);",
        markup: `<Pagination aria-label="ページネーション" pageCount={${pageCount}}${attr("disabled", args?.disabled)} bind:page>
  <PaginationList>
    {#snippet children(state)}
      <PaginationItem><PaginationPrevious /></PaginationItem>
      {#each state.items as item (item)}
        <PaginationItem>
          {#if typeof item === "number"}
            <PaginationLink page={item} />
          {:else}
            <PaginationEllipsis />
          {/if}
        </PaginationItem>
      {/each}
      <PaginationItem><PaginationNext /></PaginationItem>
    {/snippet}
  </PaginationList>
</Pagination>`,
      };
    },
  },
  "Navigation/Stepper": {
    summary: "複数ステップの進行・完了状態とパネル切替を管理するステッパー。",
    importPath:
      'import { Stepper, StepperIndicator, StepperItem, StepperList, StepperNext, StepperPanel, StepperPrevious, StepperTitle, StepperTrigger } from "@mkx419/rize-ui/stepper";',
    uiSdkSlug: "stepper",
    template: ({ args }) => {
      const linear = boolArg(args, "linear", true);
      return `<Stepper aria-label="セットアップ手順"${attr("orientation", args?.orientation, "horizontal")}${linear ? " linear" : ""}>
  <StepperList>
    <StepperItem value="account">
      <StepperTrigger>
        <StepperIndicator>1</StepperIndicator>
        <StepperTitle>基本情報</StepperTitle>
      </StepperTrigger>
    </StepperItem>
    <StepperItem value="confirm">
      <StepperTrigger>
        <StepperIndicator>2</StepperIndicator>
        <StepperTitle>内容確認</StepperTitle>
      </StepperTrigger>
    </StepperItem>
  </StepperList>
  <StepperPanel value="account">基本情報を入力します。</StepperPanel>
  <StepperPanel value="confirm">入力内容を確認します。</StepperPanel>
  <StepperPrevious>戻る</StepperPrevious>
  <StepperNext>次へ</StepperNext>
</Stepper>`;
    },
  },
  "Navigation/Tabs": {
    summary:
      "非アクティブ側のサブトル背景トラックと、白抜き・上辺 2px プライマリ線のアクティブタブで構成するタブ。",
    importPath: 'import { Tabs, TabsList, TabsPanel, TabsTab } from "@mkx419/rize-ui/tabs";',
    uiSdkSlug: "tabs",
    template: ({
      args,
    }) => `<Tabs defaultValue="overview"${attr("orientation", args?.orientation, "horizontal")}>
  <TabsList aria-label="プロジェクト情報"${attr("variant", args?.variant, "underline")}>
    <TabsTab value="overview">概要</TabsTab>
    <TabsTab value="members">メンバー</TabsTab>
    <TabsTab value="schedule">スケジュール</TabsTab>
  </TabsList>
  <TabsPanel value="overview">プロジェクトの概要</TabsPanel>
  <TabsPanel value="members">参加メンバーの一覧</TabsPanel>
  <TabsPanel value="schedule">マイルストーンと予定日</TabsPanel>
</Tabs>`,
  },
  "Overlays/AlertDialog": {
    summary: "破壊的操作などの確認に特化したモーダルダイアログ。",
    importPath:
      'import { AlertDialog, AlertDialogClose, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@mkx419/rize-ui/alert-dialog";',
    uiSdkSlug: "alert-dialog",
    template: `<AlertDialog>
  <AlertDialogTrigger variant="danger-outline">下書きを削除</AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>下書きを削除しますか？</AlertDialogTitle>
      <AlertDialogDescription>削除したデータは復元できません。</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogClose variant="secondary">編集に戻る</AlertDialogClose>
      <AlertDialogClose variant="danger" value="confirm">完全に削除</AlertDialogClose>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
  },
  "Overlays/Command": {
    summary: "キーボード主導で検索・アクション実行を行えるコマンドパレット。",
    importPath:
      'import { Command, CommandEmpty, CommandGroup, CommandGroupLabel, CommandInput, CommandItem, CommandList } from "@mkx419/rize-ui/command";',
    uiSdkSlug: "command",
    template: `<Command aria-label="コマンドパレット">
  <CommandInput placeholder="機能やページを検索…" />
  <CommandList>
    <CommandEmpty>見つかりません</CommandEmpty>
    <CommandGroup>
      <CommandGroupLabel>よく使う操作</CommandGroupLabel>
      <CommandItem value="new-document">新規ドキュメントを作成</CommandItem>
      <CommandItem value="search-docs">ガイドを検索</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`,
  },
  "Overlays/Dialog": {
    summary: "フォーカストラップと背景不活性化を備えたモーダルダイアログ。",
    importPath:
      'import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@mkx419/rize-ui/dialog";',
    uiSdkSlug: "dialog",
    template: ({ args }) => {
      const showClose = boolArg(args, "showClose", true);
      return `<Dialog>
  <DialogTrigger variant="primary">モーダルを開く</DialogTrigger>
  <DialogContent${showClose ? "" : " showClose={false}"}>
    <DialogHeader>
      <DialogTitle>プロジェクト設定の編集</DialogTitle>
      <DialogDescription>既定オプションを変更できます。</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose variant="secondary">キャンセル</DialogClose>
      <DialogClose variant="primary">変更を保存</DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>`;
    },
  },
  "Overlays/Drawer": {
    summary: "画面の上下左右から引き出すフラットなサイドシート／ドロワー。",
    importPath:
      'import { Drawer, DrawerClose, DrawerContent, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@mkx419/rize-ui/drawer";',
    uiSdkSlug: "drawer",
    template: ({ args }) => `<Drawer${attr("side", args?.side ?? "right")}>
  <DrawerTrigger variant="secondary">ドロワーを開く</DrawerTrigger>
  <DrawerContent>
    <DrawerHeader><DrawerTitle>絞り込み条件</DrawerTitle></DrawerHeader>
    <DrawerFooter>
      <DrawerClose variant="secondary">閉じる</DrawerClose>
      <DrawerClose variant="primary">条件を適用</DrawerClose>
    </DrawerFooter>
  </DrawerContent>
</Drawer>`,
  },
  "Overlays/HoverCard": {
    summary: "ホバーやフォーカスで補足情報をプレビュー表示するホバーカード。",
    importPath:
      'import { HoverCard, HoverCardContent, HoverCardTrigger } from "@mkx419/rize-ui/hover-card";',
    uiSdkSlug: "hover-card",
    template: `<HoverCard>
  <HoverCardTrigger href="#profile">@tanaka_design</HoverCardTrigger>
  <HoverCardContent>プロフィール概要</HoverCardContent>
</HoverCard>`,
  },
  "Overlays/Menu": {
    summary: "項目・チェックボックス・サブメニューに対応するドロップダウンメニュー。",
    importPath:
      'import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from "@mkx419/rize-ui/menu";',
    uiSdkSlug: "menu",
    template: `<Menu>
  <MenuTrigger variant="secondary">操作メニュー</MenuTrigger>
  <MenuContent>
    <MenuItem value="edit">編集</MenuItem>
    <MenuSeparator />
    <MenuItem value="archive" color="danger">アーカイブへ移動</MenuItem>
  </MenuContent>
</Menu>`,
  },
  "Overlays/Popover": {
    summary: "トリガー付近にリッチな補足UIや操作フォームを重ねるポップオーバー。",
    importPath:
      'import { Popover, PopoverClose, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "@mkx419/rize-ui/popover";',
    uiSdkSlug: "popover",
    template: ({ args }) => `<Popover>
  <PopoverTrigger variant="secondary">クイックヘルプ</PopoverTrigger>
  <PopoverContent${attr("side", args?.side, "bottom")}${attr("align", args?.align, "start")}>
    <PopoverTitle>キーボードショートカット</PopoverTitle>
    <PopoverDescription>Ctrl + K でコマンドパレットを開けます。</PopoverDescription>
    <PopoverClose>了解しました</PopoverClose>
  </PopoverContent>
</Popover>`,
  },
  "Overlays/Tooltip": {
    summary: "ホバーとキーボードフォーカスで短いヒントを表示するツールチップ。",
    importPath:
      'import { Tooltip, TooltipContent, TooltipTrigger } from "@mkx419/rize-ui/tooltip";',
    uiSdkSlug: "tooltip",
    template: ({ args }) => `<Tooltip>
  <TooltipTrigger variant="secondary">ホバーまたはフォーカス</TooltipTrigger>
  <TooltipContent${attr("side", args?.side, "top")}>
    キーボードフォーカスおよびホバーで表示されます
  </TooltipContent>
</Tooltip>`,
  },
};

export function getStoryDocMeta(
  title?: string,
  context: StoryTemplateContext = {},
): ResolvedStoryDocMeta | undefined {
  if (!title) return undefined;
  const entry = RAW_META[title];
  if (!entry) return undefined;
  const [category = "", name = title] = title.split("/");

  const resolved = typeof entry.template === "function" ? entry.template(context) : entry.template;
  const output: TemplateOutput = typeof resolved === "string" ? { markup: resolved } : resolved;
  const importPath = output.imports ?? entry.importPath;

  return {
    name,
    category,
    summary: entry.summary,
    importPath,
    uiSdkSlug: entry.uiSdkSlug,
    code: formatSfc(importPath, output.script, output.markup),
  };
}

export const ALL_STORY_DOC_TITLES = Object.keys(RAW_META);
