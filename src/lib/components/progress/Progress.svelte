<!--
@component
`Progress` — 確定値・不確定状態と未到達ハッチングトラックを備えたプログレスバー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/progress
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/feedback-progress--determinate
-->

<script module lang="ts">
  const BASE_CLASS = "flex w-full flex-col gap-1.5";
</script>

<script lang="ts">
  import { Progress as UiProgress } from "@ui-sdk/svelte/progress";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    locale = "ja-JP",
    class: className,
    ...rest
  }: Props<typeof UiProgress> = $props();
</script>

<UiProgress {locale} class={cn(BASE_CLASS, className)} {...rest} />
