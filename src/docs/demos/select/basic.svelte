<!--
@demo
title: 基本の使い方
order: 1
-->

<script lang="ts">
  import {
    Select,
    SelectContent,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
  } from "#lib/components/select/index.ts";

  let value = $state<string | null>("general");

  const items = [
    { value: "general", label: "一般のお問い合わせ" },
    { value: "account", label: "アカウント・認証" },
    { value: "billing", label: "プラン・お支払い" },
    { value: "feature", label: "機能要望・フィードバック" },
  ];
</script>

<div class="max-w-sm">
  <Select {items} bind:value placeholder="区分を選択">
    <SelectLabel>お問い合わせ区分</SelectLabel>
    <SelectTrigger><SelectValue /></SelectTrigger>
    <SelectContent>
      {#each items as item (item.value)}
        <SelectItem value={item.value}>{item.label}</SelectItem>
      {/each}
    </SelectContent>
  </Select>
</div>
