<!--
@component
`CollapsiblePanel` — 単一セクションを開閉するコラプシブルパネル。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/collapsible
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/layout-collapsible--default
-->

<script module lang="ts">
  const BASE_CLASS = "text-ui text-neutral-fg-muted";
</script>

<script lang="ts">
  import { CollapsiblePanel as UiCollapsiblePanel } from "@ui-sdk/svelte/collapsible";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiCollapsiblePanel> = $props();
</script>

<UiCollapsiblePanel class={cn(BASE_CLASS, className)} {...rest}>
  {#snippet children(state)}
    <div class="pt-2">
      {@render userChildren?.(state)}
    </div>
  {/snippet}
</UiCollapsiblePanel>

<style>
  @layer components {
    :global([data-slot="collapsible-panel"]) {
      height: var(--collapsible-panel-height);
      overflow: hidden;
      transition:
        height 200ms cubic-bezier(0.22, 1, 0.36, 1),
        opacity 180ms ease;
    }

    :global([data-slot="collapsible-panel"]:is([data-starting-style], [data-ending-style])) {
      height: 0;
      opacity: 0;
    }

    @media (prefers-reduced-motion: reduce) {
      :global([data-slot="collapsible-panel"]) {
        transition: none;
      }
    }
  }
</style>
