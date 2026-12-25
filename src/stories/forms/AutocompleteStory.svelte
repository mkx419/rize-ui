<script lang="ts">
  import {
    Autocomplete,
    AutocompleteContent,
    AutocompleteEmpty,
    AutocompleteInput,
    AutocompleteItem,
    AutocompleteLabel,
    AutocompleteList,
  } from "#lib/components/autocomplete/index.ts";

  interface Props {
    disabled?: boolean;
  }

  let { disabled = false }: Props = $props();
  let value = $state("");

  const suggestions = [
    "プロジェクト設定",
    "メンバーを招待",
    "請求書のダウンロード",
    "API キー管理",
    "通知ルールの編集",
    "ワークスペースの削除",
  ];
</script>

<div class="flex max-w-sm flex-col gap-2">
  <Autocomplete bind:value {disabled}>
    <AutocompleteLabel>機能や設定を検索</AutocompleteLabel>
    <AutocompleteInput placeholder="例: プロジェクト、API…" />
    <AutocompleteContent>
      <AutocompleteEmpty>一致する候補がありません</AutocompleteEmpty>
      <AutocompleteList>
        {#each suggestions as item (item)}
          <AutocompleteItem value={item}>{item}</AutocompleteItem>
        {/each}
      </AutocompleteList>
    </AutocompleteContent>
  </Autocomplete>
  <p class="text-caption text-neutral-fg-muted">入力値: {value || "（未入力）"}</p>
</div>
