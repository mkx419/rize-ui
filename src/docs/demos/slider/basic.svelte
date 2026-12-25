<!--
@demo
title: 単一スライダー
order: 1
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

  let value = $state(60);
</script>

<div class="max-w-md">
  <Field>
    <Slider bind:value min={0} max={100} step={5}>
      <div class="flex items-center justify-between gap-2">
        <FieldLabel>優先度</FieldLabel>
        <SliderValue />
      </div>
      <SliderControl>
        <SliderTrack>
          <SliderIndicator />
          <SliderThumb />
        </SliderTrack>
      </SliderControl>
    </Slider>
  </Field>
</div>
