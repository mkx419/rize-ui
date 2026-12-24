<!--
@component
`Meter` — しきい値表示と未到達ハッチングトラックを備えたメーター。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/meter
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/data-display-meter--default
-->

<script module lang="ts">
  const BASE_CLASS = "flex w-full flex-col gap-1.5";
</script>

<script lang="ts">
  import { Meter as UiMeter } from "@ui-sdk/svelte/meter";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  interface MeterProps extends Props<typeof UiMeter> {
    low?: number;
    high?: number;
    optimum?: number;
  }

  let {
    value,
    min = 0,
    max = 100,
    locale = "ja-JP",
    low,
    high,
    optimum,
    class: className,
    ...rest
  }: MeterProps = $props();

  const optimumState = $derived.by(() => {
    if (low === undefined && high === undefined && optimum === undefined) {
      return undefined;
    }
    const lo = low ?? min;
    const hi = high ?? max;
    const opt = optimum ?? (min + max) / 2;
    const region = (n: number) => (n < lo ? "low" : n > hi ? "high" : "mid");
    const vRegion = region(value);
    const optRegion = region(opt);
    if (vRegion === optRegion) return "optimum";
    if (optRegion === "mid" || vRegion === "mid") return "suboptimal";
    return "even-less-good";
  });
</script>

<UiMeter
  {value}
  {min}
  {max}
  {locale}
  data-optimum={optimumState}
  class={cn(BASE_CLASS, className)}
  {...rest}
/>
