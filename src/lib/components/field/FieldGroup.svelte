<script module lang="ts">
  const BASE_CLASS = "flex flex-col gap-4";
</script>

<script lang="ts">
  import { FieldGroup as UiFieldGroup } from "@ui-sdk/svelte/field";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiFieldGroup> = $props();
</script>

<UiFieldGroup class={cn(BASE_CLASS, className)} {...rest} />
