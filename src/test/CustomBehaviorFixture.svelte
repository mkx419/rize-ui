<script lang="ts">
  import { Badge } from "#lib/components/badge/index.ts";
  import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbList,
    BreadcrumbPage,
  } from "#lib/components/breadcrumb/index.ts";
  import { Button, ButtonGroup } from "#lib/components/button/index.ts";
  import { CodeBlock } from "#lib/components/code-block/index.ts";
  import { DatePicker } from "#lib/components/date-picker/index.ts";
  import {
    Dialog,
    DialogContent,
    DialogTitle,
    DialogTrigger,
  } from "#lib/components/dialog/index.ts";
  import { Field, FieldLabel } from "#lib/components/field/index.ts";
  import { Input } from "#lib/components/input/index.ts";
  import { Rating } from "#lib/components/rating/index.ts";
  import { Spinner } from "#lib/components/spinner/index.ts";
  import { Tabs, TabsList, TabsPanel, TabsTab } from "#lib/components/tabs/index.ts";

  interface Props {
    onCodeCopy?: (code: string) => void;
    showDialogClose?: boolean;
    tabsVariant?: "underline" | "pill";
  }

  let { onCodeCopy, showDialogClose = true, tabsVariant = "pill" }: Props = $props();
</script>

<div data-testid="badge-dot">
  <Badge dot color="success">完了</Badge>
</div>
<div data-testid="badge-solid">
  <Badge variant="solid" color="primary">公開中</Badge>
</div>

<div data-testid="code-copyable">
  <CodeBlock title="demo.ts" lang="ts" code="const x = 1;" onCopy={onCodeCopy} />
</div>
<div data-testid="code-readonly">
  <CodeBlock lang="ts" code="const y = 2;" copyable={false} />
</div>

<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbPage>ホーム</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>

<ButtonGroup orientation="vertical" aria-label="操作グループ">
  <Button variant="secondary">A</Button>
  <Button variant="secondary">B</Button>
</ButtonGroup>

<Spinner />

<Field name="req-field">
  <FieldLabel requirement="required">必須項目</FieldLabel>
  <Input required />
</Field>

<Field name="opt-field">
  <FieldLabel requirement="optional">任意項目</FieldLabel>
  <Input />
</Field>

<Rating aria-label="評価" max={5} step={0.5} defaultValue={3.5} />

<DatePicker inputLabel="予約日" showHint />

<Dialog defaultOpen>
  <DialogTrigger variant="secondary">開く</DialogTrigger>
  <DialogContent showClose={showDialogClose}>
    <DialogTitle>確認</DialogTitle>
  </DialogContent>
</Dialog>

<Tabs defaultValue="a">
  <TabsList aria-label="切替" variant={tabsVariant}>
    <TabsTab value="a">タブA</TabsTab>
    <TabsTab value="b">タブB</TabsTab>
  </TabsList>
  <TabsPanel value="a">A</TabsPanel>
  <TabsPanel value="b">B</TabsPanel>
</Tabs>
