<script lang="ts">
  import {
    Select,
    SelectContent,
    SelectGroup,
    SelectGroupLabel,
    SelectItem,
    SelectLabel,
    SelectSeparator,
    SelectTrigger,
    SelectValue,
    type ListData,
  } from "#lib/components/select/index.ts";

  interface Props {
    mode?: "basic" | "grouped";
    size?: "lg" | "md" | "sm";
    disabled?: boolean;
  }

  let { mode = "basic", size = "md", disabled = false }: Props = $props();
  let value = $state<string | null>("procedure");

  const basicItems = [
    { value: "procedure", label: "オンライン申請・手続き" },
    { value: "account", label: "アカウント・認証" },
    { value: "accessibility", label: "アクセシビリティ改善要望" },
    { value: "other", label: "その他" },
  ];

  const groupedItems: ListData = [
    {
      type: "group",
      label: "住民手続き",
      items: [
        { value: "resident", label: "住民票の写し交付" },
        { value: "moving", label: "転出届オンライン提出" },
      ],
    },
    { type: "separator" },
    {
      type: "group",
      label: "税・法人手続き",
      items: [
        { value: "tax", label: "所得証明書の発行" },
        { value: "corp", label: "法人設立ワンストップ" },
      ],
    },
  ];
</script>

<div class="max-w-sm">
  {#if mode === "grouped"}
    <Select items={groupedItems} placeholder="手続きを選択してください" {disabled}>
      <SelectLabel>手続き種別（グループ付き）</SelectLabel>
      <SelectTrigger {size}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectGroupLabel>住民手続き</SelectGroupLabel>
          <SelectItem value="resident">住民票の写し交付</SelectItem>
          <SelectItem value="moving">転出届オンライン提出</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectGroupLabel>税・法人手続き</SelectGroupLabel>
          <SelectItem value="tax">所得証明書の発行</SelectItem>
          <SelectItem value="corp">法人設立ワンストップ</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  {:else}
    <Select items={basicItems} bind:value placeholder="区分を選択" {disabled}>
      <SelectLabel>お問い合わせ区分</SelectLabel>
      <SelectTrigger {size}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {#each basicItems as item (item.value)}
          <SelectItem value={item.value}>{item.label}</SelectItem>
        {/each}
      </SelectContent>
    </Select>
  {/if}
</div>
