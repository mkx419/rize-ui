<!--
@demo
title: 基本の使い方
-->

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

  let value = $state("#1C69E3");
  const presets = ["#1C69E3", "#007E46", "#EBAA1F", "#D40924", "#8951BF", "#181B1E"];
</script>

<div class="flex flex-col items-start gap-3">
  <ColorPicker aria-label="テーマカラー選択" bind:value>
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
