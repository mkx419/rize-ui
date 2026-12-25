<!--
@component
`Meter` — しきい値（low / high / optimum）表示を備えたメーター。

- Category: Data Display
- UI SDK: https://ui-sdk.dev/docs/svelte/components/meter
- Docs: https://mkx419.github.io/rize-ui/components/meter/
-->

<script module lang="ts">
  const BASE_CLASS = "flex w-full flex-col gap-1.5";
</script>

<script lang="ts">
  import { Meter as UiMeter } from "@ui-sdk/svelte/meter";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  interface MeterProps extends Props<typeof UiMeter> {
    /** 低水準域の上限しきい値（`data-optimum` 判定に使用）。 */
    low?: number;
    /** 高水準域の下限しきい値（`data-optimum` 判定に使用）。 */
    high?: number;
    /** 最適とみなす基準値（`data-optimum` の状態色を決定）。 */
    optimum?: number;
  }

  let {
    value,
    /** メーターの最小値。 */
    min = 0,
    /** メーターの最大値。 */
    max = 100,
    /** 数値・パーセント表記のロケール。 */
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
