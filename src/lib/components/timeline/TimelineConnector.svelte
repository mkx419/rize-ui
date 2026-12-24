<!--
@component
`TimelineConnector` — 進捗履歴やイベントを時系列に表示するタイムライン。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/timeline
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/data-display-timeline--application-history
-->

<script module lang="ts">
  const BASE_CLASS = "pointer-events-none absolute top-4 bottom-0 start-[0.6875rem] w-0.5 bg-neutral-border group-last:hidden data-complete:bg-success-solid/60";
</script>

<script lang="ts">
  import { TimelineConnector as UiTimelineConnector } from "@ui-sdk/svelte/timeline";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiTimelineConnector> = $props();
</script>

<UiTimelineConnector class={cn(BASE_CLASS, className)} {...rest} />
