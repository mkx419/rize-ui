<script module lang="ts">
  const BASE_CLASS = "text-center text-ui text-neutral-fg-muted data-empty:px-4 data-empty:py-8";
</script>

<script lang="ts">
  import { CommandEmpty as UiCommandEmpty } from "@ui-sdk/svelte/command";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiCommandEmpty> = $props();
</script>

<UiCommandEmpty class={cn(BASE_CLASS, className)} {...rest} />
