<!--
@component
`OTPInput` — 1 桁ずつフォーカス移動・ペースト分割に対応するワンタイムコード入力。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/otp-input
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-otpinput--six-digits
-->

<script module lang="ts">
  const BASE_CLASS = "inline-flex items-center gap-2";
</script>

<script lang="ts">
  import { OTPInput as UiOTPInput } from "@ui-sdk/svelte/otp-input";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    value = $bindable(),
    class: className,
    ...rest
  }: Props<typeof UiOTPInput> = $props();
</script>

<UiOTPInput bind:value class={cn(BASE_CLASS, className)} {...rest} />
