<!--
@component
`AccordionTrigger` — 見出しトリガーで複数セクションを開閉するアコーディオン。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/accordion
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-accordion--single
-->

<script module lang="ts">
  const BASE_CLASS = "flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-4 text-start text-body font-bold text-neutral-fg transition-colors hover:bg-neutral-bg-subtle/60 data-disabled:cursor-not-allowed data-disabled:border-y data-disabled:border-dashed data-disabled:border-neutral-fg-disabled data-disabled:bg-neutral-bg-subtle data-disabled:[background-image:var(--pattern-hatch-soft)] data-disabled:font-normal data-disabled:text-neutral-fg-disabled";
</script>

<script lang="ts">
  import ChevronDown from "@lucide/svelte/icons/chevron-down";
  import {
    AccordionHeader as UiAccordionHeader,
    AccordionTrigger as UiAccordionTrigger,
  } from "@ui-sdk/svelte/accordion";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiAccordionTrigger> = $props();
</script>

<UiAccordionHeader class="m-0">
  <UiAccordionTrigger class={cn(BASE_CLASS, className)} {...rest}>
    {#snippet children(state)}
      <span class="min-w-0 flex-1">{@render userChildren?.(state)}</span>
      <ChevronDown
        aria-hidden="true"
        class="size-4 shrink-0 text-neutral-fg-muted transition-transform duration-200 in-data-open:rotate-180 motion-reduce:transition-none"
      />
    {/snippet}
  </UiAccordionTrigger>
</UiAccordionHeader>
