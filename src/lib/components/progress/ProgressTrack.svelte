<!--
@component
`ProgressTrack` — 確定値・不確定状態と未到達ハッチングトラックを備えたプログレスバー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/progress
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/feedback-progress--determinate
-->

<script module lang="ts">
  const BASE_CLASS = "relative h-2.5 w-full overflow-hidden rounded-xs border border-neutral-border bg-neutral-bg-subtle [background-image:var(--pattern-hatch)]";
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
