<script lang="ts">
  import {
    SegmentedControl,
    SegmentedControlItem,
  } from "#lib/components/segmented-control/index.ts";

  interface Props {
    orientation?: "horizontal" | "vertical";
    disabled?: boolean;
  }

  let { orientation = "horizontal", disabled = false }: Props = $props();
  let value = $state<string | null>("list");
</script>

<div class="flex flex-col items-start gap-3">
  <SegmentedControl aria-label="表示形式" {orientation} {disabled} bind:value>
    <SegmentedControlItem value="list">リスト</SegmentedControlItem>
    <SegmentedControlItem value="grid">グリッド</SegmentedControlItem>
    <SegmentedControlItem value="board">ボード</SegmentedControlItem>
  </SegmentedControl>
  <p class="text-caption text-neutral-fg-muted">選択中: {value ?? "未選択"}</p>
</div>
