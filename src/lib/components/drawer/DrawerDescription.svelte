<script module lang="ts">
  const BASE_CLASS = "text-ui text-neutral-fg-muted";
</script>

<script lang="ts">
  import { DrawerDescription as UiDrawerDescription } from "@ui-sdk/svelte/drawer";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiDrawerDescription> = $props();
</script>

<UiDrawerDescription class={cn(BASE_CLASS, className)} {...rest} />
