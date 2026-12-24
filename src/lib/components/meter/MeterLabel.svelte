<!--
@component
`MeterLabel` — しきい値表示と未到達ハッチングトラックを備えたメーター。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/meter
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/data-display-meter--default
-->

<script module lang="ts">
  const BASE_CLASS = "text-ui font-bold text-neutral-fg";
</script>

<script lang="ts">
  import { MeterLabel as UiMeterLabel } from "@ui-sdk/svelte/meter";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiMeterLabel> = $props();
</script>

<UiMeterLabel class={cn(BASE_CLASS, className)} {...rest} />
