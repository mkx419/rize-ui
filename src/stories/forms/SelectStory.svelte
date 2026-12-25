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
  let value = $state<string | null>("general");

  const basicItems = [
    { value: "general", label: "一般のお問い合わせ" },
    { value: "account", label: "アカウント・認証" },
    { value: "billing", label: "プラン・お支払い" },
    { value: "feature", label: "機能要望・フィードバック" },
  ];

  const groupedItems: ListData = [
    {
      type: "group",
      label: "チャット連携",
      items: [
        { value: "slack", label: "Slack" },
        { value: "discord", label: "Discord" },
      ],
    },
    { type: "separator" },
    {
      type: "group",
      label: "メール・その他",
      items: [
        { value: "email", label: "メール通知" },
        { value: "webhook", label: "Webhook" },
      ],
    },
  ];
</script>

<div class="max-w-sm">
  {#if mode === "grouped"}
    <Select items={groupedItems} placeholder="通知先を選択してください" {disabled}>
      <SelectLabel>通知チャンネル（グループ付き）</SelectLabel>
      <SelectTrigger {size}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectGroupLabel>チャット連携</SelectGroupLabel>
          <SelectItem value="slack">Slack</SelectItem>
          <SelectItem value="discord">Discord</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectGroupLabel>メール・その他</SelectGroupLabel>
          <SelectItem value="email">メール通知</SelectItem>
          <SelectItem value="webhook">Webhook</SelectItem>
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
