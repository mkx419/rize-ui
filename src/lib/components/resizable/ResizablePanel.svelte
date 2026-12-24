<script module lang="ts">
  const BASE_CLASS = "min-h-0 min-w-0 overflow-auto";
</script>

<script lang="ts">
  import { ResizablePanel as UiResizablePanel } from "@ui-sdk/svelte/resizable";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiResizablePanel> = $props();
</script>

<UiResizablePanel class={cn(BASE_CLASS, className)} {...rest} />

<style>
  @layer components {
    :global([data-slot="resizable-panel"]) {
      flex: 0 0 var(--resizable-panel-size);
    }
  }
</style>
