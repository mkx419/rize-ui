<!--
@component
`NumberInputDecrement` — locale="ja-JP" と増減ステッパーを備えた数値入力。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/number-input
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-numberinput--default
-->

<script module lang="ts">
  import { NUMBER_STEP_BTN } from "./styles.js";

  const BASE_CLASS = `border-e ${NUMBER_STEP_BTN}`;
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
