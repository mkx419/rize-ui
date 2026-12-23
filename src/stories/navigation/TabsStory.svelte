<script lang="ts">
  import {
    Tabs,
    TabsList,
    TabsPanel,
    TabsTab,
  } from "#lib/components/tabs/index.ts";

  interface Props {
    variant?: "underline" | "pill";
    orientation?: "horizontal" | "vertical";
  }

  let { variant = "underline", orientation = "horizontal" }: Props = $props();
</script>

<div class="max-w-xl">
  <Tabs defaultValue="overview" {orientation}>
    <TabsList aria-label="制度案内" {variant}>
      <TabsTab value="overview">概要</TabsTab>
      <TabsTab value="requirements">必要書類</TabsTab>
      <TabsTab value="schedule">スケジュール</TabsTab>
      <TabsTab value="disabled" disabled>準備中</TabsTab>
    </TabsList>
    <TabsPanel value="overview">
      オンライン手続きにより、窓口へ来庁することなく 24 時間申請が可能です。
    </TabsPanel>
    <TabsPanel value="requirements">
      マイナンバーカードおよび対応するスマートフォンをご用意ください。
    </TabsPanel>
    <TabsPanel value="schedule">
      申請受付後、通常 3〜5 営業日以内に審査結果をお知らせします。
    </TabsPanel>
    <TabsPanel value="disabled">準備中です。</TabsPanel>
  </Tabs>
</div>
