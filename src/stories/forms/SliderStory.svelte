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

  interface Props {
    mode?: "single" | "range" | "vertical";
    disabled?: boolean;
  }

  let { mode = "single", disabled = false }: Props = $props();
  let single = $state(60);
  let range = $state([25, 75]);
</script>

<div class="max-w-md">
  {#if mode === "range"}
    <Field>
      <Slider bind:value={range} min={0} max={100} step={5} {disabled}>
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
  {:else if mode === "vertical"}
    <Field class="items-center">
      <Slider orientation="vertical" defaultValue={50} {disabled}>
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
            <SliderThumb aria-label="音量" />
          </SliderTrack>
        </SliderControl>
      </Slider>
      <FieldLabel>音量</FieldLabel>
    </Field>
  {:else}
    <Field>
      <Slider bind:value={single} min={0} max={100} step={5} {disabled}>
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
  {/if}
</div>
