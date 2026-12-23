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
    "住民票の写し交付申請",
    "転出届オンライン提出",
    "所得・課税証明書の発行",
    "マイナンバーカード更新予約",
    "児童手当の現況届",
    "パスポート新規申請",
  ];
</script>

<div class="flex max-w-sm flex-col gap-2">
  <Autocomplete bind:value {disabled}>
    <AutocompleteLabel>手続き名で検索</AutocompleteLabel>
    <AutocompleteInput placeholder="例: 住民票、転出届…" />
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
