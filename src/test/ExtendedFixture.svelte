<script lang="ts">
  import {
    AspectRatio,
    Button,
    ButtonGroup,
    Calendar,
    CodeBlock,
    Collapsible,
    CollapsiblePanel,
    CollapsibleTrigger,
    ColorPicker,
    ColorPickerArea,
    ColorPickerInput,
    ColorPickerSlider,
    Combobox,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxLabel,
    ComboboxList,
    Command,
    CommandEmpty,
    CommandGroup,
    CommandGroupLabel,
    CommandInput,
    CommandItem,
    CommandList,
    DateInput,
    DatePicker,
    Empty,
    EmptyDescription,
    EmptyTitle,
    Kbd,
    Listbox,
    ListboxItem,
    Meter,
    MeterIndicator,
    MeterLabel,
    MeterTrack,
    MeterValue,
    NumberInput,
    NumberInputControl,
    NumberInputDecrement,
    NumberInputGroup,
    NumberInputIncrement,
    OTPInput,
    OTPInputGroup,
    OTPInputSlot,
    PasswordInput,
    PasswordInputControl,
    PasswordInputToggle,
    Rating,
    Skeleton,
    Spinner,
    Stepper,
    StepperIndicator,
    StepperItem,
    StepperList,
    StepperNext,
    StepperPanel,
    StepperPrevious,
    StepperTitle,
    StepperTrigger,
    TimeInput,
    Timeline,
    TimelineItem,
    TimelineMarker,
    TimelineTitle,
    Toolbar,
    ToolbarButton,
    Tree,
    TreeGroup,
    TreeItem,
    TreeItemLabel,
  } from "#lib/index.ts";

  let quantity = $state<number | null>(3);
  let password = $state("secret123");
  let otp = $state("");
  let ratingValue = $state(4);
  let pref = $state<string | null>("tokyo");
  let channel = $state<string | null>("email");
  let selectedNode = $state<string | null>("button");
  let lastCommand = $state("");

  const prefectures = [
    { value: "tokyo", label: "東京都" },
    { value: "osaka", label: "大阪府" },
    { value: "fukuoka", label: "福岡県" },
  ];
</script>

<main>
  <Collapsible>
    <CollapsibleTrigger>詳細を表示</CollapsibleTrigger>
    <CollapsiblePanel>展開された詳細テキスト</CollapsiblePanel>
  </Collapsible>

  <Stepper aria-label="セットアップ手順">
    <StepperList>
      <StepperItem value="step1">
        <StepperTrigger>
          <StepperIndicator>1</StepperIndicator>
          <StepperTitle>基本情報</StepperTitle>
        </StepperTrigger>
      </StepperItem>
      <StepperItem value="step2">
        <StepperTrigger>
          <StepperIndicator>2</StepperIndicator>
          <StepperTitle>確認</StepperTitle>
        </StepperTrigger>
      </StepperItem>
    </StepperList>
    <StepperPanel value="step1">ステップ1の内容</StepperPanel>
    <StepperPanel value="step2">ステップ2の内容</StepperPanel>
    <StepperPrevious>戻る</StepperPrevious>
    <StepperNext>次へ</StepperNext>
  </Stepper>

  <NumberInput aria-label="部数" min={1} max={10} bind:value={quantity}>
    <NumberInputGroup>
      <NumberInputDecrement />
      <NumberInputControl aria-label="部数" />
      <NumberInputIncrement />
    </NumberInputGroup>
  </NumberInput>
  <output data-testid="quantity">{quantity}</output>

  <PasswordInput bind:value={password}>
    <PasswordInputControl aria-label="パスワード" />
    <PasswordInputToggle />
  </PasswordInput>

  <OTPInput aria-label="確認コード" length={4} bind:value={otp}>
    <OTPInputGroup>
      <OTPInputSlot index={0} />
      <OTPInputSlot index={1} />
      <OTPInputSlot index={2} />
      <OTPInputSlot index={3} />
    </OTPInputGroup>
  </OTPInput>

  <Rating aria-label="満足度評価" max={5} bind:value={ratingValue} />

  <Combobox items={prefectures} bind:value={pref}>
    <ComboboxLabel>都道府県</ComboboxLabel>
    <ComboboxInput />
    <ComboboxContent>
      <ComboboxEmpty>なし</ComboboxEmpty>
      <ComboboxList>
        {#each prefectures as item (item.value)}
          <ComboboxItem value={item.value}>{item.label}</ComboboxItem>
        {/each}
      </ComboboxList>
    </ComboboxContent>
  </Combobox>

  <Listbox aria-label="通知方法" bind:value={channel}>
    <ListboxItem value="email">メール</ListboxItem>
    <ListboxItem value="sms">SMS</ListboxItem>
  </Listbox>
  <output data-testid="channel">{channel}</output>

  <Command aria-label="クイックコマンド">
    <CommandInput placeholder="検索" />
    <CommandList>
      <CommandEmpty>なし</CommandEmpty>
      <CommandGroup>
        <CommandGroupLabel>操作</CommandGroupLabel>
        <CommandItem value="save" onSelect={() => (lastCommand = "保存実行")}>
          下書きを保存
        </CommandItem>
      </CommandGroup>
    </CommandList>
  </Command>
  <output data-testid="command">{lastCommand}</output>

  <Tree aria-label="ファイル一覧" defaultExpanded={["src"]} bind:value={selectedNode}>
    <TreeItem value="src">
      <TreeItemLabel>src</TreeItemLabel>
      <TreeGroup>
        <TreeItem value="button">
          <TreeItemLabel>Button.svelte</TreeItemLabel>
        </TreeItem>
        <TreeItem value="input">
          <TreeItemLabel>Input.svelte</TreeItemLabel>
        </TreeItem>
      </TreeGroup>
    </TreeItem>
  </Tree>

  <Meter value={72} min={0} max={100}>
    <MeterLabel>使用率</MeterLabel>
    <MeterValue />
    <MeterTrack>
      <MeterIndicator />
    </MeterTrack>
  </Meter>

  <Timeline aria-label="履歴">
    <TimelineItem status="complete">
      <TimelineMarker />
      <TimelineTitle>受付完了</TimelineTitle>
    </TimelineItem>
    <TimelineItem status="current">
      <TimelineMarker />
      <TimelineTitle>処理中</TimelineTitle>
    </TimelineItem>
  </Timeline>

  <DateInput aria-label="開始日" />
  <TimeInput aria-label="予約時刻" />
  <Calendar aria-label="カレンダー" />
  <DatePicker inputLabel="予約日" />

  <ColorPicker aria-label="ブランドカラー" defaultValue="#0052cc">
    <ColorPickerArea />
    <ColorPickerSlider channel="hue" aria-label="色相" />
    <ColorPickerInput aria-label="カラーコード" />
  </ColorPicker>

  <Toolbar aria-label="書式ツールバー">
    <ToolbarButton>太字</ToolbarButton>
    <ToolbarButton>斜体</ToolbarButton>
  </Toolbar>

  <ButtonGroup aria-label="表示期間">
    <Button variant="secondary">日</Button>
    <Button variant="secondary">週</Button>
    <Button variant="secondary">月</Button>
  </ButtonGroup>

  <AspectRatio ratio={16 / 9}>
    <span>プレビュー</span>
  </AspectRatio>
  <Empty>
    <EmptyTitle>データなし</EmptyTitle>
    <EmptyDescription>条件に一致する結果はありません。</EmptyDescription>
  </Empty>
  <Kbd>Ctrl</Kbd>
  <CodeBlock title="demo.ts" lang="ts" code="const x = 1;" />
  <Skeleton class="h-4 w-24" />
  <Spinner />
</main>
