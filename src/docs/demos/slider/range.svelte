<!--
@demo
title: 範囲スライダー
order: 2
-->

<script lang="ts">
  import { Field, FieldLabel } from "#lib/components/field/index.ts";
  import {
    Slider,
    SliderControl,
    SliderIndicator,
    SliderThumb,
    SliderTrack,
    SliderValue,
  } from "#lib/components/slider/index.ts";

  let value = $state([25, 75]);
</script>

<div class="max-w-md">
  <Field>
    <Slider bind:value min={0} max={100} step={5}>
      <div class="flex items-center justify-between gap-2">
        <FieldLabel>価格帯</FieldLabel>
        <SliderValue />
      </div>
      <SliderControl>
        <SliderTrack>
          <SliderIndicator />
          <SliderThumb index={0} aria-label="最小値" />
          <SliderThumb index={1} aria-label="最大値" />
        </SliderTrack>
      </SliderControl>
    </Slider>
  </Field>
</div>
