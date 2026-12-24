<!--
@component
`OTPInputGroup` — 1 桁ずつフォーカス移動・ペースト分割に対応するワンタイムコード入力。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/otp-input
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-otpinput--six-digits
-->

<script module lang="ts">
  const BASE_CLASS = "inline-flex items-center gap-1.5";
</script>

<script lang="ts">
  import { OTPInputGroup as UiOTPInputGroup } from "@ui-sdk/svelte/otp-input";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiOTPInputGroup> = $props();
</script>

<UiOTPInputGroup class={cn(BASE_CLASS, className)} {...rest} />
