<!--
@component
`TimelineDescription` — 進捗履歴やイベントを時系列に表示するタイムライン。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/timeline
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/data-display-timeline--application-history
-->

<script module lang="ts">
  const BASE_CLASS = "col-start-2 mt-1 text-ui text-neutral-fg-muted";
</script>

<script lang="ts">
  import { TimelineDescription as UiTimelineDescription } from "@ui-sdk/svelte/timeline";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiTimelineDescription> = $props();
</script>

<UiTimelineDescription class={cn(BASE_CLASS, className)} {...rest} />
