<script lang="ts">
  import {
    Meter,
    MeterIndicator,
    MeterLabel,
    MeterTrack,
    MeterValue,
  } from "#lib/components/meter/index.ts";

  interface Props {
    mode?: "single" | "thresholds";
    value?: number;
  }

  let { mode = "single", value = 68 }: Props = $props();
</script>

<div class="flex max-w-md flex-col gap-5">
  {#if mode === "thresholds"}
    <Meter value={28} min={0} max={100} low={40} high={80} optimum={20}>
      <div class="flex items-center justify-between">
        <MeterLabel>ストレージ使用量（余裕あり）</MeterLabel>
        <MeterValue />
      </div>
      <MeterTrack>
        <MeterIndicator />
      </MeterTrack>
    </Meter>

    <Meter value={65} min={0} max={100} low={40} high={80} optimum={20}>
      <div class="flex items-center justify-between">
        <MeterLabel>ストレージ使用量（注意）</MeterLabel>
        <MeterValue />
      </div>
      <MeterTrack>
        <MeterIndicator />
      </MeterTrack>
    </Meter>

    <Meter value={92} min={0} max={100} low={40} high={80} optimum={20}>
      <div class="flex items-center justify-between">
        <MeterLabel>ストレージ使用量（逼迫）</MeterLabel>
        <MeterValue />
      </div>
      <MeterTrack>
        <MeterIndicator />
      </MeterTrack>
    </Meter>
  {:else}
    <Meter {value} min={0} max={100}>
      <div class="flex items-center justify-between">
        <MeterLabel>月間API利用枠</MeterLabel>
        <MeterValue />
      </div>
      <MeterTrack>
        <MeterIndicator />
      </MeterTrack>
    </Meter>
  {/if}
</div>
