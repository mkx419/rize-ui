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
    <TabsList aria-label="プロジェクト情報" {variant}>
      <TabsTab value="overview">概要</TabsTab>
      <TabsTab value="members">メンバー</TabsTab>
      <TabsTab value="schedule">スケジュール</TabsTab>
      <TabsTab value="disabled" disabled>準備中</TabsTab>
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
    <TabsPanel value="disabled">準備中です。</TabsPanel>
  </Tabs>
</div>
