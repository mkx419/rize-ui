<!--
@component
`HoverCardTrigger` — ホバーやフォーカスで補足情報をプレビューするホバーカード。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/hover-card
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-hovercard--default
-->

<script module lang="ts">
  const BASE_CLASS = "inline-flex items-center rounded-xs font-medium text-primary-fg underline underline-offset-4 transition-colors hover:text-primary-solid-hover";
</script>

<script lang="ts">
  import { HoverCardTrigger as UiHoverCardTrigger } from "@ui-sdk/svelte/hover-card";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiHoverCardTrigger> = $props();
</script>

<UiHoverCardTrigger class={cn(BASE_CLASS, className)} {...rest} />
