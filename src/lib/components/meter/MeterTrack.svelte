<!--
@component
`MeterTrack` — しきい値表示を備えたメーター。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/meter
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/data-display-meter--default
-->

<script module lang="ts">
  import { BAR_TRACK } from "#lib/internal/styles.js";

  const BASE_CLASS = BAR_TRACK;
</script>

<script lang="ts">
  import { MeterTrack as UiMeterTrack } from "@ui-sdk/svelte/meter";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiMeterTrack> = $props();
</script>

<UiMeterTrack class={cn(BASE_CLASS, className)} {...rest} />
