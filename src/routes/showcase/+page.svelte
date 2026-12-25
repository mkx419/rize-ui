<script lang="ts">
  import { docHref } from "../../docs/paths.js";

  import {
    Accordion,
    AccordionItem,
    AccordionPanel,
    AccordionTrigger,
    Alert,
    AlertDescription,
    AlertDialog,
    AlertDialogClose,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
    AlertTitle,
    Avatar,
    AvatarFallback,
    Badge,
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
    Button,
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
    Checkbox,
    CheckboxGroup,
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
    Field,
    FieldDescription,
    FieldError,
    FieldLabel,
    Input,
    InputClear,
    InputGroup,
    Label,
    Menu,
    MenuCheckboxItem,
    MenuContent,
    MenuGroup,
    MenuGroupLabel,
    MenuItem,
    MenuSeparator,
    MenuTrigger,
    Pagination,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationList,
    PaginationNext,
    PaginationPrevious,
    Popover,
    PopoverClose,
    PopoverContent,
    PopoverDescription,
    PopoverTitle,
    PopoverTrigger,
    Progress,
    ProgressIndicator,
    ProgressLabel,
    ProgressTrack,
    ProgressValue,
    Radio,
    RadioGroup,
    SegmentedControl,
    SegmentedControlItem,
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
    Separator,
    Slider,
    SliderControl,
    SliderIndicator,
    SliderThumb,
    SliderTrack,
    SliderValue,
    Switch,
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
    Tabs,
    TabsList,
    TabsPanel,
    TabsTab,
    Textarea,
    toast,
    Toggle,
    ToggleGroup,
    Tooltip,
    TooltipContent,
    TooltipTrigger,
  } from "#lib/index.ts";

  let darkMode = $state(false);
  let userName = $state("山田 太郎");
  let userEmail = $state("taro.yamada@example.com");
  let inquiryCategory = $state<string | null>("general");
  let contactMethod = $state<string | null>("email");
  let notifications = $state<string[]>(["comments"]);
  let autoSave = $state(true);
  let priorityScore = $state(60);
  let viewMode = $state<string | null>("list");
  let currentPage = $state(1);
  let progressValue = $state(65);
  let showArchived = $state(false);
  let compactRows = $state(false);
  let submittedSummary = $state("");
  let deletedCount = $state(0);

  const categories = [
    { value: "general", label: "一般のお問い合わせ" },
    { value: "account", label: "アカウント・認証" },
    { value: "billing", label: "プラン・お支払い" },
    { value: "feature", label: "機能要望・フィードバック" },
  ];

  const projects = [
    {
      id: "INV-2026-001",
      title: "Pro プラン年間契約",
      team: "デザインチーム",
      status: "完了",
      statusColor: "success" as const,
      updatedAt: "2026-12-20",
    },
    {
      id: "INV-2026-002",
      title: "ストレージ追加オプション",
      team: "開発チーム",
      status: "処理中",
      statusColor: "info" as const,
      updatedAt: "2026-12-22",
    },
    {
      id: "INV-2026-003",
      title: "SSO セキュリティ拡張",
      team: "情報システム",
      status: "要確認",
      statusColor: "warning" as const,
      updatedAt: "2026-12-23",
    },
    {
      id: "INV-2026-004",
      title: "カスタムドメイン設定",
      team: "マーケティング",
      status: "失敗",
      statusColor: "danger" as const,
      updatedAt: "2026-12-24",
    },
  ];

  function toggleTheme(next: boolean) {
    darkMode = next;
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("dark", next);
    }
  }

  function handleFormSubmit(event: SubmitEvent) {
    event.preventDefault();
    const label =
      categories.find((c) => c.value === inquiryCategory)?.label ?? "未選択";
    submittedSummary = `${userName} 様（${label}）のお問い合わせを受け付けました。`;
    toast.success("送信しました", {
      description: submittedSummary,
    });
  }
</script>

<svelte:head>
  <title>rize-ui — コンポーネントライブラリ</title>
</svelte:head>

<div class="min-h-dvh bg-neutral-bg text-neutral-fg">
  <header
    class="sticky top-0 z-30 border-b border-neutral-border bg-neutral-bg/95 backdrop-blur-xs"
  >
    <div
      class="mx-auto flex max-w-280 items-center justify-between gap-4 px-5 py-3.5"
    >
      <div class="flex items-center gap-3">
        <span
          class="inline-flex size-8 items-center justify-center rounded-xs bg-primary-solid text-ui font-bold text-primary-on-solid"
          aria-hidden="true"
        >
          R
        </span>
        <div>
          <p class="text-subhead font-bold leading-none">rize-ui</p>
          <p class="text-caption text-neutral-fg-muted">
            UI SDK × shadcn/ui × デジタル庁デザインシステム
          </p>
        </div>
      </div>

      <div class="flex items-center gap-4">
        <a
          href={docHref("/")}
          class="rounded-xs border border-neutral-border px-3 py-1.5 text-caption font-medium text-neutral-fg transition-colors hover:border-neutral-border-strong hover:bg-neutral-bg-subtle"
        >
          ドキュメント
        </a>
        <Field orientation="horizontal" class="items-center gap-2">
          <Switch
            checked={darkMode}
            onCheckedChange={toggleTheme}
            size="sm"
          />
          <FieldLabel class="text-caption">ダークモード</FieldLabel>
        </Field>
      </div>
    </div>
  </header>

  <main class="mx-auto flex max-w-280 flex-col gap-10 px-5 py-8">
    <section class="flex flex-col gap-3">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#top">ホーム</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="#components">デザインシステム</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>コンポーネント一覧</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div class="flex flex-col gap-2">
        <h1 class="text-display font-bold text-neutral-fg">
          rize-ui コンポーネントライブラリ
        </h1>
        <p class="max-w-180 text-body text-neutral-fg-muted">
          UI SDK の堅牢なアクセシビリティと振る舞いを土台に、shadcn/ui
          のコンポーザブルな設計とデジタル庁デザインシステムの明瞭な視認性・操作性を融合した
          Svelte 5 コンポーネント集です。
        </p>
      </div>
    </section>

    <Separator />

    <section id="components" class="flex flex-col gap-5">
      <h2 class="text-heading font-bold">アクション・選択コントロール</h2>

      <div class="grid gap-5 desktop:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Button</CardTitle>
            <CardDescription>
              primary / secondary / ghost / danger / danger-outline の
              5 バリアント構成
            </CardDescription>
          </CardHeader>
          <CardContent class="flex flex-col gap-4">
            <div class="flex flex-wrap items-center gap-2">
              <Button variant="primary" size="lg">
                作成する (lg)
              </Button>
              <Button variant="primary" size="md">
                保存する (md)
              </Button>
              <Button variant="primary" size="sm">
                実行 (sm)
              </Button>
              <Button variant="secondary" size="xs">
                コピー (xs)
              </Button>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">キャンセル</Button>
              <Button variant="ghost">ヘルプ</Button>
              <Button variant="danger">削除する</Button>
              <Button variant="danger-outline">解除</Button>
              <Button variant="primary" disabled>無効状態</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Toggle / SegmentedControl</CardTitle>
            <CardDescription>
              押下状態の保持や表示モードの切り替え
            </CardDescription>
          </CardHeader>
          <CardContent class="flex flex-col gap-4">
            <div class="flex flex-wrap items-center gap-3">
              <Toggle variant="outline" defaultPressed>ピン留め</Toggle>
              <ToggleGroup multiple aria-label="書式設定" defaultValue={["bold"]}>
                <Toggle value="bold">太字</Toggle>
                <Toggle value="italic">斜体</Toggle>
                <Toggle value="underline">下線</Toggle>
              </ToggleGroup>
            </div>

            <Field>
              <FieldLabel>表示形式</FieldLabel>
              <SegmentedControl bind:value={viewMode}>
                <SegmentedControlItem value="list">リスト</SegmentedControlItem>
                <SegmentedControlItem value="grid">グリッド</SegmentedControlItem>
                <SegmentedControlItem value="table">テーブル</SegmentedControlItem>
              </SegmentedControl>
            </Field>
          </CardContent>
        </Card>
      </div>
    </section>

    <section class="flex flex-col gap-5">
      <h2 class="text-heading font-bold">フォーム・入力コントロール</h2>

      <Card>
        <CardHeader>
          <CardTitle>お問い合わせフォーム</CardTitle>
          <CardDescription>
            必須・任意ラベル、サポートテキスト、エラー検証を備えたフォーム構成
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form class="flex flex-col gap-5" onsubmit={handleFormSubmit}>
            <div class="grid gap-4 desktop:grid-cols-2">
              <Field name="user-name">
                <FieldLabel requirement="required">お名前</FieldLabel>
                <InputGroup>
                  <Input
                    bind:value={userName}
                    required
                    placeholder="例：山田 太郎"
                  />
                  <InputClear aria-label="お名前をクリア" />
                </InputGroup>
                <FieldDescription>
                  チームや返信メールで表示されるお名前を入力してください。
                </FieldDescription>
                <FieldError match="valueMissing">
                  お名前を入力してください。
                </FieldError>
              </Field>

              <Field name="user-email">
                <FieldLabel requirement="required">メールアドレス</FieldLabel>
                <Input
                  type="email"
                  bind:value={userEmail}
                  required
                  placeholder="taro@example.com"
                />
                <FieldDescription>
                  お問い合わせへの返信および通知メールの送信に使用します。
                </FieldDescription>
                <FieldError match="valueMissing">
                  メールアドレスを入力してください。
                </FieldError>
                <FieldError match="typeMismatch">
                  正しいメールアドレス形式で入力してください。
                </FieldError>
              </Field>
            </div>

            <div class="grid gap-4 desktop:grid-cols-2">
              <Field name="inquiry-category">
                <FieldLabel requirement="required">お問い合わせ区分</FieldLabel>
                <Select
                  items={categories}
                  bind:value={inquiryCategory}
                  placeholder="区分を選択してください"
                  required
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {#each categories as category (category.value)}
                      <SelectItem value={category.value}>
                        {category.label}
                      </SelectItem>
                    {/each}
                  </SelectContent>
                </Select>
                <FieldError>お問い合わせ区分を選択してください。</FieldError>
              </Field>

              <Field>
                <Slider bind:value={priorityScore} min={0} max={100} step={5}>
                  <div class="flex items-center justify-between gap-2">
                    <FieldLabel requirement="optional">
                      希望対応優先度
                    </FieldLabel>
                    <SliderValue />
                  </div>
                  <SliderControl>
                    <SliderTrack>
                      <SliderIndicator />
                      <SliderThumb />
                    </SliderTrack>
                  </SliderControl>
                </Slider>
                <FieldDescription>
                  0〜100 の範囲で優先度を設定できます。
                </FieldDescription>
              </Field>
            </div>

            <div class="grid gap-5 desktop:grid-cols-2">
              <Field>
                <FieldLabel requirement="required">希望連絡方法</FieldLabel>
                <RadioGroup
                  name="contact-method"
                  bind:value={contactMethod}
                  orientation="horizontal"
                >
                  <Label>
                    <Radio value="email" />
                    メール
                  </Label>
                  <Label>
                    <Radio value="phone" />
                    電話
                  </Label>
                  <Label>
                    <Radio value="chat" />
                    チャット
                  </Label>
                </RadioGroup>
              </Field>

              <Field>
                <FieldLabel requirement="optional">受信する通知</FieldLabel>
                <CheckboxGroup
                  name="notifications"
                  bind:value={notifications}
                  orientation="horizontal"
                >
                  <Label>
                    <Checkbox value="comments" />
                    コメントとメンション
                  </Label>
                  <Label>
                    <Checkbox value="deadline" />
                    期限リマインダー
                  </Label>
                  <Label>
                    <Checkbox value="news" />
                    プロダクトの更新情報
                  </Label>
                </CheckboxGroup>
              </Field>
            </div>

            <Field name="remarks">
              <FieldLabel requirement="optional">補足事項</FieldLabel>
              <Textarea
                autoResize
                placeholder="担当者への連絡事項があればご記入ください。"
              />
              <FieldDescription>
                入力内容に応じてテキストエリアの高さが自動調整されます。
              </FieldDescription>
            </Field>

            <Field orientation="horizontal" class="items-center">
              <Switch name="auto-save" bind:checked={autoSave} />
              <div class="flex flex-col gap-0.5">
                <FieldLabel>入力内容の自動一時保存を有効にする</FieldLabel>
                <FieldDescription>
                  ブラウザを閉じても入力途中の内容が保持されます。
                </FieldDescription>
              </div>
            </Field>

            {#if submittedSummary}
              <Alert color="success" variant="subtle">
                <AlertTitle>送信完了</AlertTitle>
                <AlertDescription>{submittedSummary}</AlertDescription>
              </Alert>
            {/if}

            <div class="flex flex-wrap items-center justify-end gap-2">
              <Button type="reset" variant="secondary">
                入力をリセット
              </Button>
              <Button type="submit" variant="primary">
                内容を確認して送信
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </section>

    <section class="flex flex-col gap-5">
      <h2 class="text-heading font-bold">フィードバック・ステータス表示</h2>

      <div class="grid gap-4 desktop:grid-cols-2">
        <div class="flex flex-col gap-3">
          <Alert color="info" variant="outline">
            <AlertTitle>システムメンテナンスのお知らせ</AlertTitle>
            <AlertDescription>
              12月28日（日）2:00〜5:00 の間、一部機能を一時停止します。
            </AlertDescription>
          </Alert>
          <Alert color="success" variant="outline">
            <AlertTitle>設定を保存しました</AlertTitle>
            <AlertDescription>
              ワークスペースの通知設定が正常に更新されました。
            </AlertDescription>
          </Alert>
          <Alert color="warning" variant="outline">
            <AlertTitle>ストレージ上限に近づいています</AlertTitle>
            <AlertDescription>
              不要なファイルを整理するか、プランのアップグレードをご検討ください。
            </AlertDescription>
          </Alert>
          <Alert color="danger" variant="outline">
            <AlertTitle>入力内容に不備があります</AlertTitle>
            <AlertDescription>
              必須項目および形式エラーを確認のうえ、再度お試しください。
            </AlertDescription>
          </Alert>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Badge / Progress / Avatar / Toast</CardTitle>
            <CardDescription>
              ステータス表示、進捗バー、プロフィール表現、トースト通知
            </CardDescription>
          </CardHeader>
          <CardContent class="flex flex-col gap-5">
            <div class="flex flex-wrap items-center gap-2">
              <Badge color="neutral">下書き</Badge>
              <Badge color="primary">公開中</Badge>
              <Badge color="info">処理中</Badge>
              <Badge color="success">完了</Badge>
              <Badge color="warning">要確認</Badge>
              <Badge color="danger">エラー</Badge>
              <Badge color="primary" variant="solid">NEW</Badge>
              <Badge color="danger" variant="outline">重要</Badge>
            </div>

            <div class="flex flex-col gap-3">
              <Progress value={progressValue}>
                <div class="flex items-center justify-between gap-2">
                  <ProgressLabel>ファイルアップロード進捗</ProgressLabel>
                  <ProgressValue />
                </div>
                <ProgressTrack>
                  <ProgressIndicator />
                </ProgressTrack>
              </Progress>
              <div class="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  onclick={() =>
                    (progressValue = Math.max(0, progressValue - 15))}
                >
                  -15%
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  onclick={() =>
                    (progressValue = Math.min(100, progressValue + 15))}
                >
                  +15%
                </Button>
              </div>
            </div>

            <div class="flex items-center gap-3">
              <Avatar size="lg" role="img" aria-label="山田 太郎のアバター">
                <AvatarFallback>山田</AvatarFallback>
              </Avatar>
              <Avatar size="md" role="img" aria-label="佐藤 花子のアバター">
                <AvatarFallback>佐藤</AvatarFallback>
              </Avatar>
              <Avatar size="sm" role="img" aria-label="鈴木 一郎のアバター">
                <AvatarFallback>鈴木</AvatarFallback>
              </Avatar>
            </div>

            <div class="flex flex-wrap items-center gap-2">
              <Button
                size="sm"
                variant="secondary"
                onclick={() =>
                  toast.info("お知らせ", {
                    description: "新しい通知が届いています。",
                  })}
              >
                Info トースト
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onclick={() =>
                  toast.success("保存しました", {
                    description: "設定変更が反映されました。",
                    action: {
                      label: "元に戻す",
                      onAction: () => toast("変更を元に戻しました"),
                    },
                  })}
              >
                Success トースト
              </Button>
              <Button
                size="sm"
                variant="danger-outline"
                onclick={() =>
                  toast.error("送信に失敗しました", {
                    description: "ネットワーク接続を確認してください。",
                  })}
              >
                Error トースト
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>

    <section class="flex flex-col gap-5">
      <h2 class="text-heading font-bold">オーバーレイ・ポップアップ</h2>

      <Card>
        <CardContent class="flex flex-wrap items-center gap-3">
          <Dialog>
            <DialogTrigger variant="primary">
              モーダルを開く
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>プロジェクト設定の編集</DialogTitle>
                <DialogDescription>
                  プロジェクトの既定オプションを変更できます。変更はすぐに反映されます。
                </DialogDescription>
              </DialogHeader>
              <Field>
                <FieldLabel>プロジェクトメモ</FieldLabel>
                <Input defaultValue="次期リリース対象" />
              </Field>
              <DialogFooter>
                <DialogClose variant="secondary">キャンセル</DialogClose>
                <DialogClose variant="primary">
                  変更を保存
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <AlertDialog>
            <AlertDialogTrigger variant="danger-outline">
              下書きを削除
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>下書きを削除しますか？</AlertDialogTitle>
                <AlertDialogDescription>
                  削除した下書きデータは復元できません。よろしければ「完全に削除」を選択してください。
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogClose variant="secondary">
                  編集に戻る
                </AlertDialogClose>
                <AlertDialogClose
                  variant="danger"
                  value="confirm"
                  data-agent-confirm="保存済みの下書きデータを完全に削除します"
                  onclick={() => {
                    deletedCount += 1;
                    toast.warning("下書きを削除しました");
                  }}
                >
                  完全に削除
                </AlertDialogClose>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>

          <Drawer side="right">
            <DrawerTrigger variant="secondary">
              サイドドロワーを開く
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>絞り込み条件</DrawerTitle>
                <DrawerDescription>
                  請求一覧の表示条件を設定します。
                </DrawerDescription>
              </DrawerHeader>
              <div class="flex flex-col gap-4">
                <Field>
                  <FieldLabel>キーワード検索</FieldLabel>
                  <Input placeholder="請求番号・項目名" />
                </Field>
                <Field orientation="horizontal" class="items-center">
                  <Switch bind:checked={showArchived} />
                  <FieldLabel>アーカイブ済みを表示</FieldLabel>
                </Field>
              </div>
              <DrawerFooter>
                <DrawerClose variant="secondary">閉じる</DrawerClose>
                <DrawerClose variant="primary">
                  条件を適用
                </DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>

          <Popover>
            <PopoverTrigger variant="secondary">クイックヘルプ</PopoverTrigger>
            <PopoverContent>
              <PopoverTitle>キーボードショートカット</PopoverTitle>
              <PopoverDescription>
                Ctrl + K でコマンドパレットを開き、ページ移動や検索を素早く実行できます。
              </PopoverDescription>
              <div class="mt-3 flex justify-end">
                <PopoverClose>了解しました</PopoverClose>
              </div>
            </PopoverContent>
          </Popover>

          <Menu
            onAction={(value) =>
              toast.info(`操作「${value}」を実行しました`)
            }
          >
            <MenuTrigger variant="secondary">操作メニュー</MenuTrigger>
            <MenuContent>
              <MenuGroup>
                <MenuGroupLabel>ドキュメント操作</MenuGroupLabel>
                <MenuItem value="印刷プレビュー">印刷プレビュー</MenuItem>
                <MenuItem value="CSVエクスポート">CSV エクスポート</MenuItem>
              </MenuGroup>
              <MenuSeparator />
              <MenuCheckboxItem value="compact" bind:checked={compactRows}>
                コンパクト表示
              </MenuCheckboxItem>
              <MenuSeparator />
              <MenuItem value="アーカイブ" color="danger">
                アーカイブへ移動
              </MenuItem>
            </MenuContent>
          </Menu>

          <Tooltip>
            <TooltipTrigger variant="ghost">
              ツールチップ確認
            </TooltipTrigger>
            <TooltipContent>
              キーボードフォーカスおよびホバーで表示されます
            </TooltipContent>
          </Tooltip>

          {#if deletedCount > 0}
            <span class="font-mono text-caption text-neutral-fg-muted">
              削除回数: {deletedCount}
            </span>
          {/if}
        </CardContent>
      </Card>
    </section>

    <section class="flex flex-col gap-5">
      <h2 class="text-heading font-bold">ナビゲーション・データ表示</h2>

      <div class="grid gap-5 desktop:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Tabs（Underline / Pill）</CardTitle>
            <CardDescription>
              DADS アンダーライン型と shadcn ピル型を切り替え可能
            </CardDescription>
          </CardHeader>
          <CardContent class="flex flex-col gap-6">
            <Tabs defaultValue="overview">
              <TabsList aria-label="プロジェクト情報" variant="underline">
                <TabsTab value="overview">概要</TabsTab>
                <TabsTab value="members">メンバー</TabsTab>
                <TabsTab value="schedule">スケジュール</TabsTab>
              </TabsList>
              <TabsPanel value="overview">
                プロジェクトの目的、関連リンク、最新のステータスサマリーを確認できます。
              </TabsPanel>
              <TabsPanel value="members">
                参加メンバーの一覧とロール（管理者・編集者・閲覧者）を管理します。
              </TabsPanel>
              <TabsPanel value="schedule">
                マイルストーンと次期リリースの予定日を時系列で確認できます。
              </TabsPanel>
            </Tabs>

            <Tabs defaultValue="week">
              <TabsList aria-label="集計期間" variant="pill">
                <TabsTab value="day">日次</TabsTab>
                <TabsTab value="week">週次</TabsTab>
                <TabsTab value="month">月次</TabsTab>
              </TabsList>
              <TabsPanel value="day">本日のアクティブユーザー：42 人</TabsPanel>
              <TabsPanel value="week">今週のアクティブユーザー：286 人</TabsPanel>
              <TabsPanel value="month">今月のアクティブユーザー：1,240 人</TabsPanel>
            </Tabs>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Accordion</CardTitle>
            <CardDescription>
              開閉状態とキーボード操作に対応したアコーディオン
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion aria-label="よくある質問" defaultValue={["faq-1"]}>
              <AccordionItem value="faq-1">
                <AccordionTrigger>
                  プランはいつでも変更できますか？
                </AccordionTrigger>
                <AccordionPanel>
                  はい、管理画面の請求設定からいつでもアップグレード・ダウングレードが可能です。
                </AccordionPanel>
              </AccordionItem>
              <AccordionItem value="faq-2">
                <AccordionTrigger>
                  支払い方法には何がありますか？
                </AccordionTrigger>
                <AccordionPanel>
                  クレジットカード、請求書払い、および口座振替に対応しています。
                </AccordionPanel>
              </AccordionItem>
              <AccordionItem value="faq-3">
                <AccordionTrigger>
                  スマートフォンからでも利用できますか？
                </AccordionTrigger>
                <AccordionPanel>
                  はい、最新の iOS / Android ブラウザから主要機能をご利用いただけます。
                </AccordionPanel>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Table &amp; Pagination</CardTitle>
          <CardDescription>請求履歴一覧テーブルとページネーション</CardDescription>
        </CardHeader>
        <CardContent class="flex flex-col gap-4">
          <Table>
            <TableCaption>最近の請求履歴（全 48 件）</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>請求番号</TableHead>
                <TableHead>項目名</TableHead>
                <TableHead>担当チーム</TableHead>
                <TableHead>ステータス</TableHead>
                <TableHead>最終更新日</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {#each projects as row (row.id)}
                <TableRow>
                  <TableCell class="font-mono text-caption">{row.id}</TableCell>
                  <TableCell class="font-bold">{row.title}</TableCell>
                  <TableCell>{row.team}</TableCell>
                  <TableCell>
                    <Badge color={row.statusColor} variant="subtle">
                      {row.status}
                    </Badge>
                  </TableCell>
                  <TableCell class="font-mono text-caption text-neutral-fg-muted">
                    {row.updatedAt}
                  </TableCell>
                </TableRow>
              {/each}
            </TableBody>
          </Table>

          <Pagination
            aria-label="請求履歴ページネーション"
            bind:page={currentPage}
            pageCount={8}
          >
            <PaginationList>
              {#snippet children(state)}
                <PaginationItem>
                  <PaginationPrevious />
                </PaginationItem>
                {#each state.items as item (item)}
                  <PaginationItem>
                    {#if typeof item === "number"}
                      <PaginationLink page={item} />
                    {:else}
                      <PaginationEllipsis />
                    {/if}
                  </PaginationItem>
                {/each}
                <PaginationItem>
                  <PaginationNext />
                </PaginationItem>
              {/snippet}
            </PaginationList>
          </Pagination>
        </CardContent>
        <CardFooter>
          <span class="text-caption text-neutral-fg-muted">
            現在のページ: {currentPage} / 8
          </span>
        </CardFooter>
      </Card>
    </section>
  </main>
</div>
