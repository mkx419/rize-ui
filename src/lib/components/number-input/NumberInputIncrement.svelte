<!--
@component
`NumberInputIncrement` — locale="ja-JP" と増減ステッパーを備えた数値入力。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/number-input
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-numberinput--default
-->

<script module lang="ts">
  import { NUMBER_STEP_BTN } from "./styles.js";

  const BASE_CLASS = `border-s ${NUMBER_STEP_BTN}`;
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
