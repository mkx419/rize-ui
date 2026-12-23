<script lang="ts">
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
  let applicantName = $state("山田 太郎");
  let applicantEmail = $state("taro.yamada@example.go.jp");
  let inquiryCategory = $state<string | null>("procedure");
  let contactMethod = $state<string | null>("email");
  let notifications = $state<string[]>(["status"]);
  let autoSave = $state(true);
  let budgetRange = $state(60);
  let viewMode = $state<string | null>("list");
  let currentPage = $state(1);
  let progressValue = $state(65);
  let showArchived = $state(false);
  let compactRows = $state(false);
  let submittedSummary = $state("");
  let deletedCount = $state(0);

  const categories = [
    { value: "procedure", label: "オンライン申請・手続き" },
    { value: "account", label: "アカウント・認証" },
    { value: "accessibility", label: "アクセシビリティ改善要望" },
    { value: "other", label: "その他のお問い合わせ" },
  ];

  const applications = [
    {
      id: "APP-2026-001",
      title: "住民票の写し交付申請",
      department: "市民課",
      status: "完了",
      statusColor: "success" as const,
      updatedAt: "2026-12-20",
    },
    {
      id: "APP-2026-002",
      title: "転出届オンライン提出",
      department: "戸籍住民課",
      status: "審査中",
      statusColor: "info" as const,
      updatedAt: "2026-12-22",
    },
    {
      id: "APP-2026-003",
      title: "所得証明書の発行依頼",
      department: "税務課",
      status: "要確認",
      statusColor: "warning" as const,
      updatedAt: "2026-12-23",
    },
    {
      id: "APP-2026-004",
      title: "法人設立ワンストップ届出",
      department: "産業振興課",
      status: "差戻し",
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
    submittedSummary = `${applicantName} 様（${label}）の申請を受け付けました。`;
    toast.success("申請を送信しました", {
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
          class="inline-flex size-8 items-center justify-center rounded-lg bg-primary-solid text-ui font-bold text-primary-on-solid"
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
        <div class="flex flex-wrap items-center gap-2">
          <Badge color="primary" variant="subtle">Svelte 5</Badge>
          <Badge color="info" variant="subtle">@ui-sdk/svelte</Badge>
          <Badge color="success" variant="subtle">APCA-W3 準拠設計</Badge>
        </div>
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
              solid / subtle / outline / text の 4 バリアントと 3 サイズ構成
            </CardDescription>
          </CardHeader>
          <CardContent class="flex flex-col gap-4">
            <div class="flex flex-wrap items-center gap-2">
              <Button variant="solid" color="primary" size="lg">
                申請する (lg)
              </Button>
              <Button variant="solid" color="primary" size="md">
                保存する (md)
              </Button>
              <Button variant="solid" color="primary" size="sm">
                実行 (sm)
              </Button>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <Button variant="solid" color="danger">削除する</Button>
              <Button variant="subtle" color="neutral">下書き保存</Button>
              <Button variant="subtle" color="primary">詳細を見る</Button>
              <Button variant="subtle" color="danger">取り消す</Button>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <Button variant="outline" color="neutral">キャンセル</Button>
              <Button variant="outline" color="primary">編集</Button>
              <Button variant="outline" color="danger">解除</Button>
              <Button variant="text" color="primary">ヘルプ</Button>
              <Button variant="solid" color="primary" disabled>無効状態</Button>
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
          <CardTitle>オンライン手続き申請フォーム</CardTitle>
          <CardDescription>
            必須・任意バッジ、サポートテキスト、エラー検証を備えた DADS スタイルのフォーム構成
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form class="flex flex-col gap-5" onsubmit={handleFormSubmit}>
            <div class="grid gap-4 desktop:grid-cols-2">
              <Field name="applicant-name">
                <FieldLabel requirement="required">申請者氏名</FieldLabel>
                <InputGroup>
                  <Input
                    bind:value={applicantName}
                    required
                    placeholder="例：山田 太郎"
                  />
                  <InputClear aria-label="申請者氏名をクリア" />
                </InputGroup>
                <FieldDescription>
                  住民票に記載されている氏名を入力してください。
                </FieldDescription>
                <FieldError match="valueMissing">
                  申請者氏名を入力してください。
                </FieldError>
              </Field>

              <Field name="applicant-email">
                <FieldLabel requirement="required">メールアドレス</FieldLabel>
                <Input
                  type="email"
                  bind:value={applicantEmail}
                  required
                  placeholder="taro@example.go.jp"
                />
                <FieldDescription>
                  受付完了メールおよび審査結果の通知に使用します。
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
                <FieldLabel requirement="required">手続き区分</FieldLabel>
                <Select
                  items={categories}
                  bind:value={inquiryCategory}
                  placeholder="手続き区分を選択してください"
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
                <FieldError>手続き区分を選択してください。</FieldError>
              </Field>

              <Field>
                <Slider bind:value={budgetRange} min={0} max={100} step={5}>
                  <div class="flex items-center justify-between gap-2">
                    <FieldLabel requirement="optional">
                      希望処理優先度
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
                    <Radio value="mail" />
                    郵送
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
                    <Checkbox value="status" />
                    審査状況の更新
                  </Label>
                  <Label>
                    <Checkbox value="deadline" />
                    期限リマインダー
                  </Label>
                  <Label>
                    <Checkbox value="news" />
                    制度のお知らせ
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
                <AlertTitle>受付完了</AlertTitle>
                <AlertDescription>{submittedSummary}</AlertDescription>
              </Alert>
            {/if}

            <div class="flex flex-wrap items-center justify-end gap-2">
              <Button type="reset" variant="outline" color="neutral">
                入力をリセット
              </Button>
              <Button type="submit" variant="solid" color="primary">
                内容を確認して申請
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
              12月28日（日）2:00〜5:00 の間、オンライン申請を一時停止します。
            </AlertDescription>
          </Alert>
          <Alert color="success" variant="outline">
            <AlertTitle>本人確認が完了しました</AlertTitle>
            <AlertDescription>
              マイナンバーカードによる電子署名が正常に検証されました。
            </AlertDescription>
          </Alert>
          <Alert color="warning" variant="outline">
            <AlertTitle>提出期限が近づいています</AlertTitle>
            <AlertDescription>
              添付書類のアップロードは 3 日以内に完了してください。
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
              <Badge color="info">審査中</Badge>
              <Badge color="success">承認済</Badge>
              <Badge color="warning">要確認</Badge>
              <Badge color="danger">差戻し</Badge>
              <Badge color="primary" variant="solid">NEW</Badge>
              <Badge color="danger" variant="outline">重要</Badge>
            </div>

            <div class="flex flex-col gap-3">
              <Progress value={progressValue}>
                <div class="flex items-center justify-between gap-2">
                  <ProgressLabel>書類アップロード進捗</ProgressLabel>
                  <ProgressValue />
                </div>
                <ProgressTrack>
                  <ProgressIndicator />
                </ProgressTrack>
              </Progress>
              <div class="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onclick={() =>
                    (progressValue = Math.max(0, progressValue - 15))}
                >
                  -15%
                </Button>
                <Button
                  size="sm"
                  variant="outline"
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
                variant="subtle"
                color="primary"
                onclick={() =>
                  toast.info("お知らせ", {
                    description: "新しい通知が届いています。",
                  })}
              >
                Info トースト
              </Button>
              <Button
                size="sm"
                variant="subtle"
                color="neutral"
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
                variant="subtle"
                color="danger"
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
            <DialogTrigger variant="solid" color="primary">
              モーダルを開く
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>申請設定の編集</DialogTitle>
                <DialogDescription>
                  申請時の既定オプションを変更できます。変更はすぐに反映されます。
                </DialogDescription>
              </DialogHeader>
              <Field>
                <FieldLabel>担当者メモ</FieldLabel>
                <Input defaultValue="優先対応案件" />
              </Field>
              <DialogFooter>
                <DialogClose variant="outline">キャンセル</DialogClose>
                <DialogClose variant="solid" color="primary">
                  変更を保存
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <AlertDialog>
            <AlertDialogTrigger variant="outline" color="danger">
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
                <AlertDialogClose variant="outline">
                  編集に戻る
                </AlertDialogClose>
                <AlertDialogClose
                  variant="solid"
                  color="danger"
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
            <DrawerTrigger variant="outline">
              サイドドロワーを開く
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>絞り込み条件</DrawerTitle>
                <DrawerDescription>
                  申請一覧の表示条件を設定します。
                </DrawerDescription>
              </DrawerHeader>
              <div class="flex flex-col gap-4">
                <Field>
                  <FieldLabel>キーワード検索</FieldLabel>
                  <Input placeholder="申請番号・手続き名" />
                </Field>
                <Field orientation="horizontal" class="items-center">
                  <Switch bind:checked={showArchived} />
                  <FieldLabel>アーカイブ済みを表示</FieldLabel>
                </Field>
              </div>
              <DrawerFooter>
                <DrawerClose variant="outline">閉じる</DrawerClose>
                <DrawerClose variant="solid" color="primary">
                  条件を適用
                </DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>

          <Popover>
            <PopoverTrigger variant="subtle">クイックヘルプ</PopoverTrigger>
            <PopoverContent>
              <PopoverTitle>電子証明書について</PopoverTitle>
              <PopoverDescription>
                署名用電子証明書はマイナンバーカード交付時に設定した 6〜16
                桁の英数字パスワードが必要です。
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
            <MenuTrigger variant="outline">操作メニュー</MenuTrigger>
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
            <TooltipTrigger variant="text" color="primary">
              ツールチップ確認
            </TooltipTrigger>
            <TooltipContent>
              キーボードフォーカスおよびホバーで表示されます
            </TooltipContent>
          </Tooltip>

          {#if deletedCount > 0}
            <Badge color="neutral">削除回数: {deletedCount}</Badge>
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
              <TabsList aria-label="制度案内" variant="underline">
                <TabsTab value="overview">概要</TabsTab>
                <TabsTab value="requirements">必要書類</TabsTab>
                <TabsTab value="schedule">スケジュール</TabsTab>
              </TabsList>
              <TabsPanel value="overview">
                オンライン手続きにより、窓口へ来庁することなく 24
                時間申請が可能です。
              </TabsPanel>
              <TabsPanel value="requirements">
                マイナンバーカードおよび対応する IC カードリーダーまたはスマートフォンをご用意ください。
              </TabsPanel>
              <TabsPanel value="schedule">
                申請受付後、通常 3〜5 営業日以内に審査結果をお知らせします。
              </TabsPanel>
            </Tabs>

            <Tabs defaultValue="week">
              <TabsList aria-label="集計期間" variant="pill">
                <TabsTab value="day">日次</TabsTab>
                <TabsTab value="week">週次</TabsTab>
                <TabsTab value="month">月次</TabsTab>
              </TabsList>
              <TabsPanel value="day">本日の新規申請件数：42 件</TabsPanel>
              <TabsPanel value="week">今週の新規申請件数：286 件</TabsPanel>
              <TabsPanel value="month">今月の新規申請件数：1,240 件</TabsPanel>
            </Tabs>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Accordion</CardTitle>
            <CardDescription>
              デジタル庁デザインシステム準拠の開閉アコーディオン
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion aria-label="よくある質問" defaultValue={["faq-1"]}>
              <AccordionItem value="faq-1">
                <AccordionTrigger>
                  申請後に内容の修正はできますか？
                </AccordionTrigger>
                <AccordionPanel>
                  審査開始前であれば、マイページの申請履歴から取り下げのうえ再申請いただけます。
                </AccordionPanel>
              </AccordionItem>
              <AccordionItem value="faq-2">
                <AccordionTrigger>
                  手数料の支払い方法には何がありますか？
                </AccordionTrigger>
                <AccordionPanel>
                  クレジットカード、インターネットバンキング（Pay-easy）、およびコード決済に対応しています。
                </AccordionPanel>
              </AccordionItem>
              <AccordionItem value="faq-3">
                <AccordionTrigger>
                  スマートフォンからでも手続きできますか？
                </AccordionTrigger>
                <AccordionPanel>
                  はい、NFC 読み取りに対応した iOS / Android
                  端末からすべてのオンライン手続きをご利用いただけます。
                </AccordionPanel>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Table &amp; Pagination</CardTitle>
          <CardDescription>申請状況一覧テーブルとページネーション</CardDescription>
        </CardHeader>
        <CardContent class="flex flex-col gap-4">
          <Table>
            <TableCaption>最新のオンライン申請履歴（全 48 件）</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>申請番号</TableHead>
                <TableHead>手続き名</TableHead>
                <TableHead>担当部署</TableHead>
                <TableHead>ステータス</TableHead>
                <TableHead>最終更新日</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {#each applications as row (row.id)}
                <TableRow>
                  <TableCell class="font-mono text-caption">{row.id}</TableCell>
                  <TableCell class="font-bold">{row.title}</TableCell>
                  <TableCell>{row.department}</TableCell>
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
            aria-label="申請履歴ページネーション"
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
