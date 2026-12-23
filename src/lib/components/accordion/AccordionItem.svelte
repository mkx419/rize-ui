<script module lang="ts">
  const BASE_CLASS = "flex flex-col";
</script>

<script lang="ts">
  import { AccordionItem as UiAccordionItem } from "@ui-sdk/svelte/accordion";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiAccordionItem> = $props();
</script>

<UiAccordionItem class={cn(BASE_CLASS, className)} {...rest} />
