<!--
@component
`OTPInputSlot` — 1 桁ずつフォーカス移動・ペースト分割に対応するワンタイムコード入力。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/otp-input
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-otpinput--six-digits
-->

<script module lang="ts">
  import { DISABLED_SURFACE } from "#lib/internal/styles.js";

  const BASE_CLASS =
    "relative flex size-11 items-center justify-center rounded-xs border border-neutral-border-strong bg-neutral-bg " +
    "font-mono text-subhead font-bold text-neutral-fg transition-colors " +
    "data-active:border-primary-border data-active:outline-[2.5px] data-active:outline-offset-2 data-active:outline-focus-ring " +
    "data-active:ring-2 data-active:ring-neutral-bg " +
    "data-filled:not-data-disabled:border-neutral-fg " +
    "data-invalid:not-data-disabled:border-danger-border " +
    "data-disabled:font-normal " +
    DISABLED_SURFACE;
</script>

<script lang="ts">
  import { OTPInputSlot as UiOTPInputSlot } from "@ui-sdk/svelte/otp-input";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiOTPInputSlot> = $props();
</script>

<UiOTPInputSlot class={cn(BASE_CLASS, className)} {...rest} />
