<!--
@component
`AccordionPanel` — 見出しトリガーで複数セクションを開閉するアコーディオン。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/accordion
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-accordion--single
-->

<script module lang="ts">
  const BASE_CLASS = "text-body text-neutral-fg-muted";
</script>

<script lang="ts">
  import { AccordionPanel as UiAccordionPanel } from "@ui-sdk/svelte/accordion";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiAccordionPanel> = $props();
</script>

<UiAccordionPanel class={cn(BASE_CLASS, className)} {...rest}>
  {#snippet children(state)}
    <div class="px-4 pb-4">
      {@render userChildren?.(state)}
    </div>
  {/snippet}
</UiAccordionPanel>

<style>
  @layer components {
    :global([data-slot="accordion-panel"]) {
      height: var(--accordion-panel-height);
      overflow: hidden;
      transition:
        height 200ms cubic-bezier(0.22, 1, 0.36, 1),
        opacity 180ms ease;
    }

    :global([data-slot="accordion-panel"]:is([data-starting-style], [data-ending-style])) {
      height: 0;
      opacity: 0;
    }

    @media (prefers-reduced-motion: reduce) {
      :global([data-slot="accordion-panel"]) {
        transition: none;
      }
    }
  }
</style>
