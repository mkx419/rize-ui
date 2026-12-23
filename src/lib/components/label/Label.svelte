<script module lang="ts">
  const BASE_CLASS = "inline-flex cursor-pointer items-center gap-2 text-ui font-bold text-neutral-fg";
</script>

<script lang="ts">
  import { Label as UiLabel } from "@ui-sdk/svelte/label";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiLabel> = $props();
</script>

<UiLabel class={cn(BASE_CLASS, className)} {...rest} />
