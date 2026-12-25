<!--
@component
`ButtonGroup` — 複数のボタンやメニュートリガーを共有 1px ボーダーで隙間なく連結するコンテナ。

- Category: Actions
- Docs: https://mkx419.github.io/rize-ui/components/button-group/
-->

<script module lang="ts">
  const BASE_CLASS =
    "inline-flex w-fit items-stretch data-[orientation=vertical]:flex-col";
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  import { cn } from "#lib/utils.js";

  interface Props extends HTMLAttributes<HTMLDivElement> {
    /** ボタンを連結する方向。 */
    orientation?: "horizontal" | "vertical";
    children?: Snippet;
  }

  let {
    orientation = "horizontal",
    role = "group",
    class: className,
    children,
    ...rest
  }: Props = $props();
</script>

<div
  data-slot="button-group"
  data-orientation={orientation}
  {role}
  class={cn(BASE_CLASS, className)}
  {...rest}
>
  {@render children?.()}
</div>

<style>
  @layer utilities {
    :global(
      [data-slot="button-group"]
        > :is(button, a, [data-slot="button"], [data-slot="toggle"])
    ) {
      position: relative;
      border-radius: 0;
    }

    :global(
      [data-slot="button-group"]
        > :is(button, a, [data-slot="button"], [data-slot="toggle"]):is(
          :hover,
          :active,
          [data-open],
          [data-pressed]
        )
    ) {
      z-index: 1;
    }

    :global(
      [data-slot="button-group"]
        > :is(button, a, [data-slot="button"], [data-slot="toggle"]):is(
          :focus-visible,
          :has(:focus-visible)
        )
    ) {
      z-index: 2;
    }

    :global(
      [data-slot="button-group"][data-orientation="horizontal"]
        > :is(button, a, [data-slot="button"], [data-slot="toggle"]):not(
          :nth-child(1 of button, a, [data-slot="button"], [data-slot="toggle"])
        )
    ) {
      margin-inline-start: -1px;
    }

    :global(
      [data-slot="button-group"][data-orientation="horizontal"]
        > :nth-child(1 of button, a, [data-slot="button"], [data-slot="toggle"])
    ) {
      border-start-start-radius: var(--radius-xs);
      border-end-start-radius: var(--radius-xs);
    }

    :global(
      [data-slot="button-group"][data-orientation="horizontal"]
        > :nth-last-child(1 of button, a, [data-slot="button"], [data-slot="toggle"])
    ) {
      border-start-end-radius: var(--radius-xs);
      border-end-end-radius: var(--radius-xs);
    }

    :global(
      [data-slot="button-group"][data-orientation="vertical"]
        > :is(button, a, [data-slot="button"], [data-slot="toggle"]):not(
          :nth-child(1 of button, a, [data-slot="button"], [data-slot="toggle"])
        )
    ) {
      margin-block-start: -1px;
    }

    :global(
      [data-slot="button-group"][data-orientation="vertical"]
        > :nth-child(1 of button, a, [data-slot="button"], [data-slot="toggle"])
    ) {
      border-start-start-radius: var(--radius-xs);
      border-start-end-radius: var(--radius-xs);
    }

    :global(
      [data-slot="button-group"][data-orientation="vertical"]
        > :nth-last-child(1 of button, a, [data-slot="button"], [data-slot="toggle"])
    ) {
      border-end-start-radius: var(--radius-xs);
      border-end-end-radius: var(--radius-xs);
    }
  }
</style>
