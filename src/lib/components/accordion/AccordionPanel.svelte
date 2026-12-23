<script module lang="ts">
  const BASE_CLASS = "text-body text-neutral-fg-muted";
</script>

<script lang="ts">
  import { AccordionPanel as UiAccordionPanel } from "@ui-sdk/svelte/accordion";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiAccordionPanel> = $props();
</script>

<UiAccordionPanel class={cn(BASE_CLASS, className)} {...rest}>
  {#snippet children(state)}
    <div class="px-4 pb-4">
      {@render userChildren?.(state)}
    </div>
  {/snippet}
</UiAccordionPanel>
