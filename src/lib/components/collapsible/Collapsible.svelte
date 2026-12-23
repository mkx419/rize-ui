<script module lang="ts">
  const BASE_CLASS = "flex flex-col";
</script>

<script lang="ts">
  import { Collapsible as UiCollapsible } from "@ui-sdk/svelte/collapsible";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    open = $bindable(),
    class: className,
    ...rest
  }: Props<typeof UiCollapsible> = $props();
</script>

<UiCollapsible bind:open class={cn(BASE_CLASS, className)} {...rest} />
