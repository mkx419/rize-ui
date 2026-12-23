<script module lang="ts">
  const BASE_CLASS =
    "inline-flex flex-col gap-3 rounded-xl border border-neutral-border bg-neutral-bg-elevated p-4 text-neutral-fg";
</script>

<script lang="ts">
  import { Calendar as UiCalendar } from "@ui-sdk/svelte/calendar";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";
  import CalendarBody from "./CalendarBody.svelte";

  let {
    value = $bindable(),
    month = $bindable(),
    locale = "ja-JP",
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiCalendar> = $props();
</script>

<UiCalendar
  bind:value
  bind:month
  {locale}
  class={cn(BASE_CLASS, className)}
  {...rest}
>
  {#snippet children(state)}
    {#if userChildren}
      {@render userChildren(state)}
    {:else}
      <CalendarBody />
    {/if}
  {/snippet}
</UiCalendar>
