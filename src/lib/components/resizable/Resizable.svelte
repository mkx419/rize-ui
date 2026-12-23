<script module lang="ts">
  const BASE_CLASS = "flex size-full overflow-hidden rounded-lg border border-neutral-border data-[orientation=vertical]:flex-col";
</script>

<script lang="ts">
  import { Resizable as UiResizable } from "@ui-sdk/svelte/resizable";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    layout = $bindable(),
    class: className,
    ...rest
  }: Props<typeof UiResizable> = $props();
</script>

<UiResizable bind:layout class={cn(BASE_CLASS, className)} {...rest} />
