<!--
@demo
title: Pill 型
order: 2
-->

<script lang="ts">
  import { Tabs, TabsList, TabsPanel, TabsTab } from "#lib/components/tabs/index.ts";
</script>

<Tabs defaultValue="week">
  <TabsList aria-label="集計期間" variant="pill">
    <TabsTab value="day">日次</TabsTab>
    <TabsTab value="week">週次</TabsTab>
    <TabsTab value="month">月次</TabsTab>
  </TabsList>
  <TabsPanel value="day">本日のアクティブユーザー: 42 人</TabsPanel>
  <TabsPanel value="week">今週のアクティブユーザー: 286 人</TabsPanel>
  <TabsPanel value="month">今月のアクティブユーザー: 1,240 人</TabsPanel>
</Tabs>
