<!--
@component
`ProgressTrack` — 確定値・不確定状態に対応するプログレスバー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/progress
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/feedback-progress--determinate
-->

<script module lang="ts">
  import { BAR_TRACK } from "#lib/internal/styles.js";

  const BASE_CLASS = BAR_TRACK;
</script>

<script lang="ts">
  import { ProgressTrack as UiProgressTrack } from "@ui-sdk/svelte/progress";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiProgressTrack> = $props();
</script>

<UiProgressTrack class={cn(BASE_CLASS, className)} {...rest} />
