<script module lang="ts">
  const BASE_CLASS = "inline-flex w-9 shrink-0 cursor-pointer items-center justify-center border-e border-neutral-border text-neutral-fg transition-colors hover:bg-neutral-bg-subtle data-disabled:pointer-events-none data-disabled:text-neutral-fg-disabled data-disabled:opacity-50";
</script>

<script lang="ts">
  import Minus from "@lucide/svelte/icons/minus";
  import { NumberInputDecrement as UiNumberInputDecrement } from "@ui-sdk/svelte/number-input";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiNumberInputDecrement> =
    $props();
</script>

<UiNumberInputDecrement
  aria-label="減らす"
  class={cn(BASE_CLASS, className)}
  {...rest}
>
  {#snippet children(state)}
    {#if userChildren}
      {@render userChildren(state)}
    {:else}
      <Minus aria-hidden="true" class="size-4" />
    {/if}
  {/snippet}
</UiNumberInputDecrement>
