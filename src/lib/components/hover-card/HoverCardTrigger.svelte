<script module lang="ts">
  const BASE_CLASS = "inline-flex items-center rounded-sm font-medium text-primary-fg underline underline-offset-4 transition-colors hover:text-primary-solid-hover";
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
