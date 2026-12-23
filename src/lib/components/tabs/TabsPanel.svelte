<script module lang="ts">
  const BASE_CLASS = "min-w-0 flex-1 text-body text-neutral-fg";
</script>

<script lang="ts">
  import { TabsPanel as UiTabsPanel } from "@ui-sdk/svelte/tabs";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiTabsPanel> = $props();
</script>

<UiTabsPanel class={cn(BASE_CLASS, className)} {...rest} />
