<script module lang="ts">
  const BASE_CLASS = "text-caption text-neutral-fg-muted data-disabled:text-neutral-fg-disabled";
</script>

<script lang="ts">
  import { FieldDescription as UiFieldDescription } from "@ui-sdk/svelte/field";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiFieldDescription> = $props();
</script>

<UiFieldDescription class={cn(BASE_CLASS, className)} {...rest} />
