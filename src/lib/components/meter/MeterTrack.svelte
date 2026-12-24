<!--
@component
`MeterTrack` — しきい値表示と未到達ハッチングトラックを備えたメーター。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/meter
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/data-display-meter--default
-->

<script module lang="ts">
  const BASE_CLASS = "relative h-2.5 w-full overflow-hidden rounded-xs border border-neutral-border bg-neutral-bg-subtle [background-image:var(--pattern-hatch)]";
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
