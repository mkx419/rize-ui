<!--
@component
`TimelineMarker` — 進捗履歴やイベントを時系列に表示するタイムライン。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/timeline
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/data-display-timeline--application-history
-->

<script module lang="ts">
  const BASE_CLASS =
    "relative z-10 col-start-1 row-start-1 mt-1.5 mx-auto size-3 rounded-full border-2 border-neutral-border-strong bg-neutral-bg " +
    "data-current:border-primary-solid data-current:bg-primary-solid " +
    "data-complete:border-success-solid data-complete:bg-success-solid";
</script>

<script lang="ts">
  import { TimelineMarker as UiTimelineMarker } from "@ui-sdk/svelte/timeline";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiTimelineMarker> = $props();
</script>

<UiTimelineMarker class={cn(BASE_CLASS, className)} {...rest} />
