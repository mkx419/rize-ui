<!--
@component
`NumberInputIncrement` — locale="ja-JP" と増減ステッパーを備えた数値入力。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/number-input
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-numberinput--default
-->

<script module lang="ts">
  const BASE_CLASS = "inline-flex w-9 shrink-0 cursor-pointer items-center justify-center border-s border-neutral-border text-neutral-fg transition-colors hover:bg-neutral-bg-subtle data-disabled:pointer-events-none data-disabled:border-dashed data-disabled:border-neutral-fg-disabled data-disabled:bg-neutral-bg-subtle data-disabled:[background-image:var(--pattern-hatch-soft)] data-disabled:font-normal data-disabled:text-neutral-fg-disabled";
</script>

<script lang="ts">
  import Plus from "@lucide/svelte/icons/plus";
  import { NumberInputIncrement as UiNumberInputIncrement } from "@ui-sdk/svelte/number-input";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiNumberInputIncrement> =
    $props();
</script>

<UiNumberInputIncrement
  aria-label="増やす"
  class={cn(BASE_CLASS, className)}
  {...rest}
>
  {#snippet children(state)}
    {#if userChildren}
      {@render userChildren(state)}
    {:else}
      <Plus aria-hidden="true" class="size-4" />
    {/if}
  {/snippet}
</UiNumberInputIncrement>
