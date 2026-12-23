<script module lang="ts">
  const BASE_CLASS = "mb-1 text-subhead font-bold text-neutral-fg";
</script>

<script lang="ts">
  import { FieldLegend as UiFieldLegend } from "@ui-sdk/svelte/field";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiFieldLegend> = $props();
</script>

<UiFieldLegend class={cn(BASE_CLASS, className)} {...rest} />
