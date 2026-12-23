<script module lang="ts">
  const BASE_CLASS = "mb-1.5 block text-ui font-bold text-neutral-fg";
</script>

<script lang="ts">
  import { SelectLabel as UiSelectLabel } from "@ui-sdk/svelte/select";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiSelectLabel> = $props();
</script>

<UiSelectLabel class={cn(BASE_CLASS, className)} {...rest} />
