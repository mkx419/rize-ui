<!--
@component
`TimelineItem` — 進捗履歴やイベントを時系列に表示するタイムライン。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/timeline
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/data-display-timeline--application-history
-->

<script module lang="ts">
  const BASE_CLASS = "group relative grid grid-cols-[1.5rem_1fr] gap-x-3 pb-6 last:pb-0";
</script>

<script lang="ts">
  import { TimelineItem as UiTimelineItem } from "@ui-sdk/svelte/timeline";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiTimelineItem> = $props();
</script>

<UiTimelineItem class={cn(BASE_CLASS, className)} {...rest} />
