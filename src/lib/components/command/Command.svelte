<script module lang="ts">
  const BASE_CLASS = "flex w-full flex-col overflow-hidden rounded-xl border border-neutral-border-strong bg-neutral-bg-elevated text-neutral-fg shadow-md";
</script>

<script lang="ts">
  import { Command as UiCommand } from "@ui-sdk/svelte/command";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    query = $bindable(),
    class: className,
    ...rest
  }: Props<typeof UiCommand> = $props();
</script>

<UiCommand bind:query class={cn(BASE_CLASS, className)} {...rest} />
