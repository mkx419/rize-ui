<!--
@component
`NavigationMenuTrigger` — サイトナビゲーションと展開パネルを管理するナビゲーションメニュー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/navigation-menu
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-navigationmenu--default
-->

<script module lang="ts">
  const BASE_CLASS = "inline-flex min-h-9 cursor-pointer select-none items-center gap-1.5 rounded-xs border border-transparent px-3 py-1.5 text-ui font-medium text-neutral-fg transition-colors hover:bg-neutral-bg-subtle data-open:bg-neutral-bg-subtle data-disabled:pointer-events-none data-disabled:border-dashed data-disabled:border-neutral-fg-disabled data-disabled:bg-neutral-bg-subtle data-disabled:[background-image:var(--pattern-hatch-soft)] data-disabled:font-normal data-disabled:text-neutral-fg-disabled";
</script>

<script lang="ts">
  import ChevronDown from "@lucide/svelte/icons/chevron-down";
  import { NavigationMenuTrigger as UiNavigationMenuTrigger } from "@ui-sdk/svelte/navigation-menu";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiNavigationMenuTrigger> = $props();
</script>

<UiNavigationMenuTrigger class={cn(BASE_CLASS, className)} {...rest}>
  {#snippet children(state)}
    <span>{@render userChildren?.(state)}</span>
    <ChevronDown
      aria-hidden="true"
      class="size-3.5 shrink-0 text-neutral-fg-muted transition-transform duration-150 in-data-open:rotate-180 motion-reduce:transition-none"
    />
  {/snippet}
</UiNavigationMenuTrigger>
