<!--
@component
`OTPInputSeparator` — 1 桁ずつフォーカス移動・ペースト分割に対応するワンタイムコード入力。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/otp-input
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-otpinput--six-digits
-->

<script module lang="ts">
  const BASE_CLASS = "inline-flex items-center justify-center text-neutral-fg-muted";
</script>

<script lang="ts">
  import Minus from "@lucide/svelte/icons/minus";
  import { OTPInputSeparator as UiOTPInputSeparator } from "@ui-sdk/svelte/otp-input";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiOTPInputSeparator> = $props();
</script>

<UiOTPInputSeparator class={cn(BASE_CLASS, className)} {...rest}>
  {#snippet children(state)}
    {#if userChildren}
      {@render userChildren(state)}
    {:else}
      <Minus aria-hidden="true" class="size-4" />
    {/if}
  {/snippet}
</UiOTPInputSeparator>
