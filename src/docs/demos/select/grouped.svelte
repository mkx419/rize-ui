<!--
@demo
title: グループ付き
order: 2
-->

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

  const items: ListData = [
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
  <Select {items} placeholder="通知先を選択してください">
    <SelectLabel>通知チャンネル</SelectLabel>
    <SelectTrigger><SelectValue /></SelectTrigger>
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
</div>
