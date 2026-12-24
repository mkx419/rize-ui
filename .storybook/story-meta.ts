export interface StoryDocMeta {
  /** Component display name */
  name: string;
  /** Category name in Storybook */
  category: string;
  /** Concise Japanese summary */
  summary: string;
  /** Subpath import specifier */
  importPath: string;
  /** UI SDK Svelte component doc slug, when backed by @ui-sdk/svelte */
  uiSdkSlug?: string;
  /** Minimal copy-pasteable usage template */
  template: string;
}

export const UI_SDK_DOCS_BASE = "https://ui-sdk.dev/docs/svelte/components";

const RAW_META: Record<string, Omit<StoryDocMeta, "name" | "category">> = {
  "Actions/Button": {
    summary:
      "solid / subtle / outline / text の 4 バリアントと lg（モバイル・主要 CTA）/ md / sm / icon* サイズを備えたボタン。",
    importPath: 'import { Button } from "@mkx419/rize-ui/button";',
    uiSdkSlug: "button",
    template: `<Button variant="solid" color="primary">申請する</Button>`,
  },
  "Actions/ButtonGroup": {
    summary:
      "複数のボタンやメニュートリガーを共有 1px ボーダーで隙間なく連結するグループコンテナ。",
    importPath: 'import { Button, ButtonGroup } from "@mkx419/rize-ui/button";',
    template: `<ButtonGroup aria-label="表示期間">
  <Button variant="outline">日</Button>
  <Button variant="outline">週</Button>
  <Button variant="outline">月</Button>
</ButtonGroup>`,
  },
  "Actions/SegmentedControl": {
    summary: "表示形式の切替など、排他的な少数選択肢を並べるセグメントコントロール。",
    importPath:
      'import { SegmentedControl, SegmentedControlItem } from "@mkx419/rize-ui/segmented-control";',
    uiSdkSlug: "segmented-control",
    template: `<SegmentedControl aria-label="表示形式" bind:value>
  <SegmentedControlItem value="list">リスト</SegmentedControlItem>
  <SegmentedControlItem value="grid">グリッド</SegmentedControlItem>
</SegmentedControl>`,
  },
  "Actions/Toggle": {
    summary: "オン／オフの押下状態を保持するトグルボタンおよびトグルグループ。",
    importPath: 'import { Toggle, ToggleGroup } from "@mkx419/rize-ui/toggle";',
    uiSdkSlug: "toggle",
    template: `<Toggle variant="outline" bind:pressed>ピン留め</Toggle>`,
  },
  "Actions/Toolbar": {
    summary: "ボタン・トグル・メニューを単一タブストップと矢印キー移動でまとめるツールバー。",
    importPath:
      'import { Toolbar, ToolbarButton, ToolbarSeparator } from "@mkx419/rize-ui/toolbar";',
    uiSdkSlug: "toolbar",
    template: `<Toolbar aria-label="書式ツールバー">
  <ToolbarButton>太字</ToolbarButton>
  <ToolbarButton>斜体</ToolbarButton>
</Toolbar>`,
  },
  "Data Display/Avatar": {
    summary: "画像とフォールバック表示を切り替えるプロフィール用アバター。",
    importPath: 'import { Avatar, AvatarFallback, AvatarImage } from "@mkx419/rize-ui/avatar";',
    uiSdkSlug: "avatar",
    template: `<Avatar size="md">
  <AvatarImage src="/avatar.png" alt="山田 太郎" />
  <AvatarFallback>山田</AvatarFallback>
</Avatar>`,
  },
  "Data Display/Badge": {
    summary:
      "subtle / solid / outline / dot（グレー背景＋ステータスドット）の 4 バリアントを持つバッジ。",
    importPath: 'import { Badge } from "@mkx419/rize-ui/badge";',
    template: `<Badge variant="dot" color="success">承認済</Badge>`,
  },
  "Data Display/CodeBlock": {
    summary: "Shiki ハイライト・行番号・ワンクリックコピーを備えたコードブロック。",
    importPath: 'import { CodeBlock } from "@mkx419/rize-ui/code-block";',
    template: `<CodeBlock code="pnpm add @mkx419/rize-ui cn" lang="bash" />`,
  },
  "Data Display/Empty": {
    summary: "検索結果 0 件やデータ未登録時を示すエンプティステート。",
    importPath: 'import { Empty, EmptyDescription, EmptyTitle } from "@mkx419/rize-ui/empty";',
    template: `<Empty>
  <EmptyTitle>データがありません</EmptyTitle>
  <EmptyDescription>条件を変更して再検索してください。</EmptyDescription>
</Empty>`,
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
    template: `<Meter value={68} min={0} max={100}>
  <MeterLabel>利用枠</MeterLabel>
  <MeterValue />
  <MeterTrack><MeterIndicator /></MeterTrack>
</Meter>`,
  },
  "Data Display/Skeleton": {
    summary: "読み込み中のプレースホルダーを示すスケルトン。",
    importPath: 'import { Skeleton } from "@mkx419/rize-ui/skeleton";',
    template: `<Skeleton class="h-4 w-48" />`,
  },
  "Data Display/Table": {
    summary: "横スクロールラッパーと明確な罫線を備えたデータテーブル。",
    importPath:
      'import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@mkx419/rize-ui/table";',
    template: `<Table>
  <TableHeader>
    <TableRow><TableHead>項目</TableHead><TableHead>状態</TableHead></TableRow>
  </TableHeader>
  <TableBody>
    <TableRow><TableCell>申請 001</TableCell><TableCell>完了</TableCell></TableRow>
  </TableBody>
</Table>`,
  },
  "Data Display/Timeline": {
    summary: "進捗履歴やイベントを時系列に表示するタイムライン。",
    importPath:
      'import { Timeline, TimelineItem, TimelineMarker, TimelineTitle } from "@mkx419/rize-ui/timeline";',
    uiSdkSlug: "timeline",
    template: `<Timeline aria-label="処理履歴">
  <TimelineItem status="complete">
    <TimelineMarker />
    <TimelineTitle>受付完了</TimelineTitle>
  </TimelineItem>
</Timeline>`,
  },
  "Data Display/Tree": {
    summary: "階層構造をキーボード操作で展開・選択できるツリービュー。",
    importPath: 'import { Tree, TreeGroup, TreeItem, TreeItemLabel } from "@mkx419/rize-ui/tree";',
    uiSdkSlug: "tree",
    template: `<Tree aria-label="ファイル一覧">
  <TreeItem value="src">
    <TreeItemLabel>src</TreeItemLabel>
  </TreeItem>
</Tree>`,
  },
  "Feedback/Alert": {
    summary: "info / success / warning / danger / neutral の状態通知アラート。",
    importPath: 'import { Alert, AlertDescription, AlertTitle } from "@mkx419/rize-ui/alert";',
    template: `<Alert color="info" variant="outline">
  <AlertTitle>お知らせ</AlertTitle>
  <AlertDescription>メンテナンスを予定しています。</AlertDescription>
</Alert>`,
  },
  "Feedback/Progress": {
    summary: "確定値・不確定状態に対応するプログレスバー。",
    importPath:
      'import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from "@mkx419/rize-ui/progress";',
    uiSdkSlug: "progress",
    template: `<Progress value={65}>
  <ProgressLabel>アップロード進捗</ProgressLabel>
  <ProgressValue />
  <ProgressTrack><ProgressIndicator /></ProgressTrack>
</Progress>`,
  },
  "Feedback/Spinner": {
    summary: "処理中を示すアクセシブルなローディングスピナー。",
    importPath: 'import { Spinner } from "@mkx419/rize-ui/spinner";',
    template: `<Spinner size="md" />`,
  },
  "Feedback/Toast": {
    summary: "ルートに <Toaster /> を配置し toast() 関数で呼び出す通知システム。",
    importPath: [
      'import { Button } from "@mkx419/rize-ui/button";',
      'import { Toaster, toast } from "@mkx419/rize-ui/toast";',
    ].join("\n"),
    uiSdkSlug: "toast",
    template: `<Toaster />
<Button onclick={() => toast.success("保存しました")}>通知を表示</Button>`,
  },
  "Forms/Autocomplete": {
    summary: "自由入力を許容しながら候補をサジェストするオートコンプリート。",
    importPath:
      'import { Autocomplete, AutocompleteContent, AutocompleteInput, AutocompleteItem, AutocompleteList } from "@mkx419/rize-ui/autocomplete";',
    uiSdkSlug: "autocomplete",
    template: `<Autocomplete items={items} bind:value>
  <AutocompleteInput placeholder="キーワード検索..." />
  <AutocompleteContent>
    <AutocompleteList>
      {#each items as item (item.value)}
        <AutocompleteItem value={item.value}>{item.label}</AutocompleteItem>
      {/each}
    </AutocompleteList>
  </AutocompleteContent>
</Autocomplete>`,
  },
  "Forms/Calendar": {
    summary: 'locale="ja-JP" デフォルトで単一・複数・範囲選択に対応するカレンダー。',
    importPath: 'import { Calendar } from "@mkx419/rize-ui/calendar";',
    uiSdkSlug: "calendar",
    template: `<Calendar aria-label="予約日" bind:value />`,
  },
  "Forms/Checkbox": {
    summary: "単体およびグループ選択・不確定状態に対応するチェックボックス。",
    importPath: [
      'import { Checkbox } from "@mkx419/rize-ui/checkbox";',
      'import { Label } from "@mkx419/rize-ui/label";',
    ].join("\n"),
    uiSdkSlug: "checkbox",
    template: `<Label>
  <Checkbox bind:checked />
  利用規約に同意する
</Label>`,
  },
  "Forms/ColorPicker": {
    summary: "スペクトル領域・スライダー・テキスト入力を備えたカラーピッカー。",
    importPath:
      'import { ColorPicker, ColorPickerArea, ColorPickerInput, ColorPickerSlider } from "@mkx419/rize-ui/color-picker";',
    uiSdkSlug: "color-picker",
    template: `<ColorPicker aria-label="ブランドカラー" defaultValue="#0052cc">
  <ColorPickerArea />
  <ColorPickerSlider channel="hue" />
  <ColorPickerInput />
</ColorPicker>`,
  },
  "Forms/Combobox": {
    summary: "検索フィルタ付きで単一・複数選択（チップ表示対応）を行えるコンボボックス。",
    importPath:
      'import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem, ComboboxList } from "@mkx419/rize-ui/combobox";',
    uiSdkSlug: "combobox",
    template: `<Combobox items={items} bind:value>
  <ComboboxInput placeholder="選択してください..." />
  <ComboboxContent>
    <ComboboxList>
      {#each items as item (item.value)}
        <ComboboxItem value={item.value}>{item.label}</ComboboxItem>
      {/each}
    </ComboboxList>
  </ComboboxContent>
</Combobox>`,
  },
  "Forms/DateInput": {
    summary: 'locale="ja-JP"（YYYY/MM/DD）デフォルトのセグメント日付入力。',
    importPath: 'import { DateInput } from "@mkx419/rize-ui/date-input";',
    uiSdkSlug: "date-input",
    template: `<DateInput aria-label="生年月日" bind:value />`,
  },
  "Forms/DatePicker": {
    summary: "テキスト入力とカレンダーポップオーバーを組み合わせた日付ピッカー。",
    importPath: 'import { DatePicker } from "@mkx419/rize-ui/date-picker";',
    uiSdkSlug: "date-picker",
    template: `<DatePicker inputLabel="予約日" showHint bind:value />`,
  },
  "Forms/Field": {
    summary:
      "ラベル・必須/任意バッジ・補足文・バリデーションエラーを関連付けるフィールドラッパー。",
    importPath: [
      'import { Field, FieldDescription, FieldError, FieldLabel } from "@mkx419/rize-ui/field";',
      'import { Input } from "@mkx419/rize-ui/input";',
    ].join("\n"),
    uiSdkSlug: "field",
    template: `<Field name="email">
  <FieldLabel requirement="required">メールアドレス</FieldLabel>
  <Input type="email" required />
  <FieldDescription>確認メールを送信します。</FieldDescription>
  <FieldError match="valueMissing">入力してください。</FieldError>
</Field>`,
  },
  "Forms/FileInput": {
    summary: "ドラッグ＆ドロップ対応のドロップゾーンとファイル一覧を備えたファイル入力。",
    importPath:
      'import { FileInput, FileInputDropzone, FileInputItem, FileInputList } from "@mkx419/rize-ui/file-input";',
    uiSdkSlug: "file-input",
    template: `<FileInput bind:value={files}>
  <FileInputDropzone>ファイルをドロップまたは選択</FileInputDropzone>
  <FileInputList>
    {#each files as file, index (file.name + file.size)}
      <FileInputItem {file} {index} />
    {/each}
  </FileInputList>
</FileInput>`,
  },
  "Forms/Input": {
    summary: "テキスト入力、InputGroup（前後アドオン）、InputClear を提供します。",
    importPath: 'import { Input, InputClear, InputGroup } from "@mkx419/rize-ui/input";',
    uiSdkSlug: "input",
    template: `<Input bind:value placeholder="氏名を入力..." />`,
  },
  "Forms/Label": {
    summary: "Checkbox / Radio / Switch などのコントロールと組み合わせるインラインラベル。",
    importPath: [
      'import { Checkbox } from "@mkx419/rize-ui/checkbox";',
      'import { Label } from "@mkx419/rize-ui/label";',
    ].join("\n"),
    uiSdkSlug: "label",
    template: `<Label>
  <Checkbox />
  メール通知を受け取る
</Label>`,
  },
  "Forms/Listbox": {
    summary: "インライン表示のままキーボードで単一・複数選択できるリストボックス。",
    importPath: 'import { Listbox, ListboxItem } from "@mkx419/rize-ui/listbox";',
    uiSdkSlug: "listbox",
    template: `<Listbox aria-label="通知方法" bind:value>
  <ListboxItem value="email">メール</ListboxItem>
  <ListboxItem value="sms">SMS</ListboxItem>
</Listbox>`,
  },
  "Forms/NumberInput": {
    summary: 'locale="ja-JP" と増減ステッパーを備えた数値入力。',
    importPath:
      'import { NumberInput, NumberInputControl, NumberInputDecrement, NumberInputGroup, NumberInputIncrement } from "@mkx419/rize-ui/number-input";',
    uiSdkSlug: "number-input",
    template: `<NumberInput min={0} max={100} bind:value>
  <NumberInputGroup>
    <NumberInputDecrement />
    <NumberInputControl aria-label="数量" />
    <NumberInputIncrement />
  </NumberInputGroup>
</NumberInput>`,
  },
  "Forms/OTPInput": {
    summary: "1 桁ずつフォーカス移動・ペースト分割に対応するワンタイムコード入力。",
    importPath:
      'import { OTPInput, OTPInputGroup, OTPInputSlot } from "@mkx419/rize-ui/otp-input";',
    uiSdkSlug: "otp-input",
    template: `<OTPInput maxLength={6} bind:value>
  <OTPInputGroup>
    {#each [0, 1, 2, 3, 4, 5] as index (index)}
      <OTPInputSlot {index} />
    {/each}
  </OTPInputGroup>
</OTPInput>`,
  },
  "Forms/PasswordInput": {
    summary: "表示／非表示トグルを内蔵したパスワード入力。",
    importPath:
      'import { PasswordInput, PasswordInputControl, PasswordInputToggle } from "@mkx419/rize-ui/password-input";',
    uiSdkSlug: "password-input",
    template: `<PasswordInput bind:value>
  <PasswordInputControl aria-label="パスワード" />
  <PasswordInputToggle />
</PasswordInput>`,
  },
  "Forms/Radio": {
    summary: "矢印キー移動とフォーム送信に対応するラジオボタン＆グループ。",
    importPath: [
      'import { Label } from "@mkx419/rize-ui/label";',
      'import { Radio, RadioGroup } from "@mkx419/rize-ui/radio";',
    ].join("\n"),
    uiSdkSlug: "radio",
    template: `<RadioGroup name="contact" bind:value>
  <Label><Radio value="email" />メール</Label>
  <Label><Radio value="phone" />電話</Label>
</RadioGroup>`,
  },
  "Forms/Rating": {
    summary: "整数・半星評価とキーボード操作に対応するレーティング。",
    importPath: 'import { Rating } from "@mkx419/rize-ui/rating";',
    uiSdkSlug: "rating",
    template: `<Rating aria-label="満足度" max={5} bind:value />`,
  },
  "Forms/Select": {
    summary: "ポップアップリストから値を選ぶアクセシブルなセレクト。",
    importPath:
      'import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@mkx419/rize-ui/select";',
    uiSdkSlug: "select",
    template: `<Select items={items} bind:value placeholder="選択してください">
  <SelectTrigger><SelectValue /></SelectTrigger>
  <SelectContent>
    {#each items as item (item.value)}
      <SelectItem value={item.value}>{item.label}</SelectItem>
    {/each}
  </SelectContent>
</Select>`,
  },
  "Forms/Slider": {
    summary: "単一値・範囲選択・キーボード操作に対応するスライダー。",
    importPath:
      'import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack } from "@mkx419/rize-ui/slider";',
    uiSdkSlug: "slider",
    template: `<Slider bind:value min={0} max={100}>
  <SliderControl>
    <SliderTrack>
      <SliderIndicator />
      <SliderThumb />
    </SliderTrack>
  </SliderControl>
</Slider>`,
  },
  "Forms/Switch": {
    summary: "設定の有効／無効を切り替えるスイッチ。",
    importPath: [
      'import { Label } from "@mkx419/rize-ui/label";',
      'import { Switch } from "@mkx419/rize-ui/switch";',
    ].join("\n"),
    uiSdkSlug: "switch",
    template: `<Label>
  <Switch bind:checked />
  自動保存を有効にする
</Label>`,
  },
  "Forms/Textarea": {
    summary: "autoResize やバリデーション状態に対応する複数行テキスト入力。",
    importPath: 'import { Textarea } from "@mkx419/rize-ui/textarea";',
    uiSdkSlug: "textarea",
    template: `<Textarea autoResize bind:value placeholder="補足事項をご記入ください" />`,
  },
  "Forms/TimeInput": {
    summary: 'locale="ja-JP"・24 時間表記デフォルトのセグメント時刻入力。',
    importPath: 'import { TimeInput } from "@mkx419/rize-ui/time-input";',
    uiSdkSlug: "time-input",
    template: `<TimeInput aria-label="開始時刻" bind:value />`,
  },
  "Layout/AspectRatio": {
    summary: "メディアやプレースホルダーを指定のアスペクト比で保つコンテナ。",
    importPath: 'import { AspectRatio } from "@mkx419/rize-ui/aspect-ratio";',
    template: `<AspectRatio ratio={16 / 9} class="rounded-sm border border-neutral-border">
  <img src="/cover.png" alt="" class="size-full object-cover" />
</AspectRatio>`,
  },
  "Layout/Card": {
    summary: "ヘッダー・本文・フッターを構造化するフラットなサーフェスカード。",
    importPath:
      'import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@mkx419/rize-ui/card";',
    template: `<Card>
  <CardHeader>
    <CardTitle>タイトル</CardTitle>
    <CardDescription>説明文</CardDescription>
  </CardHeader>
  <CardContent>本文</CardContent>
</Card>`,
  },
  "Layout/Collapsible": {
    summary: "単一セクションを開閉するコラプシブルパネル。",
    importPath:
      'import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@mkx419/rize-ui/collapsible";',
    uiSdkSlug: "collapsible",
    template: `<Collapsible>
  <CollapsibleTrigger>詳細を表示</CollapsibleTrigger>
  <CollapsiblePanel>展開コンテンツ</CollapsiblePanel>
</Collapsible>`,
  },
  "Layout/Resizable": {
    summary: "ポインター・キーボード双方で領域比率を変更できるリサイズパネル。",
    importPath:
      'import { Resizable, ResizableHandle, ResizablePanel } from "@mkx419/rize-ui/resizable";',
    uiSdkSlug: "resizable",
    template: `<Resizable>
  <ResizablePanel defaultSize={40}>左パネル</ResizablePanel>
  <ResizableHandle aria-label="サイズ変更" />
  <ResizablePanel defaultSize={60}>右パネル</ResizablePanel>
</Resizable>`,
  },
  "Layout/ScrollArea": {
    summary: "ネイティブスクロールにカスタムスクロールバーを添えるスクロール領域。",
    importPath:
      'import { ScrollArea, ScrollAreaContent, ScrollAreaScrollbar, ScrollAreaViewport } from "@mkx419/rize-ui/scroll-area";',
    uiSdkSlug: "scroll-area",
    template: `<ScrollArea class="h-64 rounded-sm border border-neutral-border">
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
    template: `<Accordion>
  <AccordionItem value="q1">
    <AccordionTrigger>よくある質問</AccordionTrigger>
    <AccordionPanel>回答テキスト</AccordionPanel>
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
    <BreadcrumbItem><BreadcrumbPage>詳細</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,
  },
  "Navigation/Carousel": {
    summary: "スワイプ・ボタン・インジケータに対応するカルーセル。",
    importPath:
      'import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, CarouselViewport } from "@mkx419/rize-ui/carousel";',
    uiSdkSlug: "carousel",
    template: `<Carousel aria-label="スライド">
  <CarouselViewport>
    <CarouselContent>
      <CarouselItem index={0}>スライド 1</CarouselItem>
    </CarouselContent>
  </CarouselViewport>
  <CarouselPrevious />
  <CarouselNext />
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
    <MenuContent><MenuItem>新規作成</MenuItem></MenuContent>
  </Menu>
</Menubar>`,
  },
  "Navigation/NavigationMenu": {
    summary: "サイトナビゲーションと展開パネルを管理するナビゲーションメニュー。",
    importPath:
      'import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@mkx419/rize-ui/navigation-menu";',
    uiSdkSlug: "navigation-menu",
    template: `<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem value="docs">
      <NavigationMenuTrigger>ガイド</NavigationMenuTrigger>
      <NavigationMenuContent>
        <NavigationMenuLink href="/docs">はじめに</NavigationMenuLink>
      </NavigationMenuContent>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>`,
  },
  "Navigation/Pagination": {
    summary: "ページ番号・前後移動・省略記号を備えたページネーション。",
    importPath:
      'import { Pagination, PaginationItem, PaginationLink, PaginationList, PaginationNext, PaginationPrevious } from "@mkx419/rize-ui/pagination";',
    uiSdkSlug: "pagination",
    template: `<Pagination pageCount={8} bind:page>
  <PaginationList>
    <PaginationItem><PaginationPrevious /></PaginationItem>
    <PaginationItem><PaginationLink page={1}>1</PaginationLink></PaginationItem>
    <PaginationItem><PaginationNext /></PaginationItem>
  </PaginationList>
</Pagination>`,
  },
  "Navigation/Stepper": {
    summary: "複数ステップの進行・完了状態とパネル切替を管理するステッパー。",
    importPath:
      'import { Stepper, StepperIndicator, StepperItem, StepperList, StepperPanel, StepperTitle, StepperTrigger } from "@mkx419/rize-ui/stepper";',
    uiSdkSlug: "stepper",
    template: `<Stepper aria-label="申請手順">
  <StepperList>
    <StepperItem value="s1">
      <StepperTrigger>
        <StepperIndicator>1</StepperIndicator>
        <StepperTitle>入力</StepperTitle>
      </StepperTrigger>
    </StepperItem>
  </StepperList>
  <StepperPanel value="s1">ステップ 1</StepperPanel>
</Stepper>`,
  },
  "Navigation/Tabs": {
    summary:
      "非アクティブ側のサブトル背景トラックと、白抜き・上辺 2px プライマリ線のアクティブタブで構成するタブ。",
    importPath: 'import { Tabs, TabsList, TabsPanel, TabsTab } from "@mkx419/rize-ui/tabs";',
    uiSdkSlug: "tabs",
    template: `<Tabs defaultValue="overview">
  <TabsList aria-label="セクション">
    <TabsTab value="overview">概要</TabsTab>
    <TabsTab value="details">詳細</TabsTab>
  </TabsList>
  <TabsPanel value="overview">概要の内容</TabsPanel>
  <TabsPanel value="details">詳細の内容</TabsPanel>
</Tabs>`,
  },
  "Overlays/AlertDialog": {
    summary: "破壊的操作などの確認に特化したモーダルダイアログ。",
    importPath:
      'import { AlertDialog, AlertDialogClose, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@mkx419/rize-ui/alert-dialog";',
    uiSdkSlug: "alert-dialog",
    template: `<AlertDialog>
  <AlertDialogTrigger variant="outline" color="danger">削除</AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>削除しますか？</AlertDialogTitle>
      <AlertDialogDescription>この操作は取り消せません。</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogClose variant="outline">キャンセル</AlertDialogClose>
      <AlertDialogClose variant="solid" color="danger">削除する</AlertDialogClose>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
  },
  "Overlays/Command": {
    summary: "キーボード主導で検索・アクション実行を行えるコマンドパレット。",
    importPath:
      'import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@mkx419/rize-ui/command";',
    uiSdkSlug: "command",
    template: `<Command>
  <CommandInput placeholder="コマンドを検索..." />
  <CommandList>
    <CommandEmpty>見つかりません</CommandEmpty>
    <CommandGroup>
      <CommandItem value="save">保存する</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`,
  },
  "Overlays/Dialog": {
    summary: "フォーカストラップと背景不活性化を備えたモーダルダイアログ。",
    importPath:
      'import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@mkx419/rize-ui/dialog";',
    uiSdkSlug: "dialog",
    template: `<Dialog>
  <DialogTrigger variant="solid" color="primary">開く</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>設定を編集</DialogTitle>
      <DialogDescription>変更内容を保存します。</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose variant="outline">閉じる</DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
  },
  "Overlays/Drawer": {
    summary: "画面の上下左右から引き出すフラットなサイドシート／ドロワー。",
    importPath:
      'import { Drawer, DrawerClose, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from "@mkx419/rize-ui/drawer";',
    uiSdkSlug: "drawer",
    template: `<Drawer side="right">
  <DrawerTrigger variant="outline">ドロワーを開く</DrawerTrigger>
  <DrawerContent>
    <DrawerHeader><DrawerTitle>絞り込み</DrawerTitle></DrawerHeader>
    <DrawerClose variant="outline">閉じる</DrawerClose>
  </DrawerContent>
</Drawer>`,
  },
  "Overlays/HoverCard": {
    summary: "ホバーやフォーカスで補足情報をプレビュー表示するホバーカード。",
    importPath:
      'import { HoverCard, HoverCardContent, HoverCardTrigger } from "@mkx419/rize-ui/hover-card";',
    uiSdkSlug: "hover-card",
    template: `<HoverCard>
  <HoverCardTrigger href="#profile">@rize-ui</HoverCardTrigger>
  <HoverCardContent>プロフィール概要</HoverCardContent>
</HoverCard>`,
  },
  "Overlays/Menu": {
    summary: "項目・チェックボックス・サブメニューに対応するドロップダウンメニュー。",
    importPath:
      'import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from "@mkx419/rize-ui/menu";',
    uiSdkSlug: "menu",
    template: `<Menu>
  <MenuTrigger variant="outline">操作</MenuTrigger>
  <MenuContent>
    <MenuItem value="edit">編集</MenuItem>
    <MenuSeparator />
    <MenuItem value="delete" color="danger">削除</MenuItem>
  </MenuContent>
</Menu>`,
  },
  "Overlays/Popover": {
    summary: "トリガー付近にリッチな補足UIや操作フォームを重ねるポップオーバー。",
    importPath:
      'import { Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "@mkx419/rize-ui/popover";',
    uiSdkSlug: "popover",
    template: `<Popover>
  <PopoverTrigger variant="subtle">ヘルプ</PopoverTrigger>
  <PopoverContent>
    <PopoverTitle>案内</PopoverTitle>
    <PopoverDescription>補足テキスト</PopoverDescription>
  </PopoverContent>
</Popover>`,
  },
  "Overlays/Tooltip": {
    summary: "ホバーとキーボードフォーカスで短いヒントを表示するツールチップ。",
    importPath:
      'import { Tooltip, TooltipContent, TooltipTrigger } from "@mkx419/rize-ui/tooltip";',
    uiSdkSlug: "tooltip",
    template: `<Tooltip>
  <TooltipTrigger variant="outline">詳細</TooltipTrigger>
  <TooltipContent>補足ヒント</TooltipContent>
</Tooltip>`,
  },
};

export function getStoryDocMeta(title?: string): StoryDocMeta | undefined {
  if (!title) return undefined;
  const entry = RAW_META[title];
  if (!entry) return undefined;
  const [category = "", name = title] = title.split("/");
  return { name, category, ...entry };
}
