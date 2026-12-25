<!--
@demo
title: 単一選択
order: 1
-->

<script lang="ts">
  import {
    Combobox,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxLabel,
    ComboboxList,
  } from "#lib/components/combobox/index.ts";

  let value = $state<string | null>("tokyo");

  const prefectures = [
    { value: "hokkaido", label: "北海道" },
    { value: "tokyo", label: "東京都" },
    { value: "kanagawa", label: "神奈川県" },
    { value: "aichi", label: "愛知県" },
    { value: "osaka", label: "大阪府" },
    { value: "fukuoka", label: "福岡県" },
  ];
</script>

<div class="max-w-sm">
  <Combobox items={prefectures} bind:value>
    <ComboboxLabel>都道府県</ComboboxLabel>
    <ComboboxInput placeholder="都道府県名で検索…" />
    <ComboboxContent>
      <ComboboxEmpty>一致する都道府県がありません</ComboboxEmpty>
      <ComboboxList>
        {#each prefectures as pref (pref.value)}
          <ComboboxItem value={pref.value}>{pref.label}</ComboboxItem>
        {/each}
      </ComboboxList>
    </ComboboxContent>
  </Combobox>
</div>
