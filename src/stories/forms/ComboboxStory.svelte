<script lang="ts">
  import {
    Combobox,
    ComboboxChip,
    ComboboxChips,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxLabel,
    ComboboxList,
  } from "#lib/components/combobox/index.ts";

  interface Props {
    multiple?: boolean;
    disabled?: boolean;
  }

  let { multiple = false, disabled = false }: Props = $props();
  let singleValue = $state<string | null>("tokyo");
  let multiValue = $state<string[]>(["tokyo", "osaka"]);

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
  {#if multiple}
    <Combobox multiple items={prefectures} bind:value={multiValue} {disabled}>
      <ComboboxLabel>対象都道府県（複数選択）</ComboboxLabel>
      <ComboboxChips
        class="flex min-h-10 flex-wrap items-center gap-1.5 rounded-md border border-neutral-border-strong bg-neutral-bg px-2.5 py-1.5"
      >
        {#each multiValue as code (code)}
          <ComboboxChip value={code}>
            {prefectures.find((p) => p.value === code)?.label ?? code}
          </ComboboxChip>
        {/each}
        <ComboboxInput
          placeholder="追加検索…"
          class="min-h-7 min-w-24 flex-1 border-0 bg-transparent px-1 py-0.5 shadow-none outline-none ring-0"
        />
      </ComboboxChips>
      <ComboboxContent>
        <ComboboxEmpty>一致する都道府県がありません</ComboboxEmpty>
        <ComboboxList>
          {#each prefectures as pref (pref.value)}
            <ComboboxItem value={pref.value}>{pref.label}</ComboboxItem>
          {/each}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  {:else}
    <Combobox items={prefectures} bind:value={singleValue} {disabled}>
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
  {/if}
</div>
