<script module lang="ts">
  const BASE_CLASS = "flex flex-col gap-1 py-0.5";
</script>

<script lang="ts">
  import { SelectGroup as UiSelectGroup } from "@ui-sdk/svelte/select";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiSelectGroup> = $props();
</script>

<UiSelectGroup class={cn(BASE_CLASS, className)} {...rest} />
