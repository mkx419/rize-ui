<script lang="ts">
  import {
    ColorPicker,
    ColorPickerArea,
    ColorPickerInput,
    ColorPickerSlider,
    ColorPickerSwatch,
    ColorPickerSwatches,
    ColorPickerSwatchItem,
  } from "#lib/components/color-picker/index.ts";

  interface Props {
    disabled?: boolean;
  }

  let { disabled = false }: Props = $props();
  let value = $state("#0052cc");

  const presets = [
    "#0052cc",
    "#0f766e",
    "#15803d",
    "#b45309",
    "#c81e1e",
    "#6d28d9",
    "#1f2937",
  ];
</script>

<div class="flex flex-col items-start gap-3">
  <ColorPicker aria-label="テーマカラー選択" bind:value {disabled}>
    <ColorPickerArea />
    <ColorPickerSlider channel="hue" aria-label="色相" />
    <div class="flex items-center gap-2">
      <ColorPickerSwatch />
      <ColorPickerInput aria-label="カラーコード" class="flex-1" />
    </div>
    <ColorPickerSwatches aria-label="プリセットカラー">
      {#each presets as color (color)}
        <ColorPickerSwatchItem value={color} />
      {/each}
    </ColorPickerSwatches>
  </ColorPicker>
  <p class="font-mono text-caption text-neutral-fg-muted">選択色: {value}</p>
</div>
