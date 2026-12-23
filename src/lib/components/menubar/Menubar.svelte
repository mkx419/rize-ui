<script module lang="ts">
  const BASE_CLASS = "inline-flex items-center gap-1 rounded-lg border border-neutral-border bg-neutral-bg-elevated p-1";
</script>

<script lang="ts">
  import { Menubar as UiMenubar } from "@ui-sdk/svelte/menubar";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiMenubar> = $props();
</script>

<UiMenubar class={cn(BASE_CLASS, className)} {...rest} />
