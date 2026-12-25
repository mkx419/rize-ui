<!--
@demo
title: 全選択付きグループ
order: 2
-->

<script lang="ts">
  import { Checkbox, CheckboxGroup } from "#lib/components/checkbox/index.ts";
  import { Label } from "#lib/components/label/index.ts";

  let selected = $state<string[]>(["status"]);
  const allValues = ["status", "deadline", "news"];
</script>

<CheckboxGroup aria-label="通知設定" bind:value={selected} {allValues}>
  <Label>
    <Checkbox parent />
    すべて選択
  </Label>
  <div class="ms-6 flex flex-col gap-2">
    <Label><Checkbox value="status" />コメントとメンション</Label>
    <Label><Checkbox value="deadline" />期限リマインダー</Label>
    <Label><Checkbox value="news" />プロダクトの更新情報</Label>
  </div>
</CheckboxGroup>
