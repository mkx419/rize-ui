<script module lang="ts">
  const BASE_CLASS = "text-ui text-neutral-fg-muted";
</script>

<script lang="ts">
  import { CollapsiblePanel as UiCollapsiblePanel } from "@ui-sdk/svelte/collapsible";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiCollapsiblePanel> = $props();
</script>

<UiCollapsiblePanel class={cn(BASE_CLASS, className)} {...rest}>
  {#snippet children(state)}
    <div class="pt-2">
      {@render userChildren?.(state)}
    </div>
  {/snippet}
</UiCollapsiblePanel>
