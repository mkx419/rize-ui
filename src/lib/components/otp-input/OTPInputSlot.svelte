<script module lang="ts">
  const BASE_CLASS = "relative flex size-11 items-center justify-center rounded-md border border-neutral-border-strong bg-neutral-bg font-mono text-subhead font-bold text-neutral-fg transition-colors data-active:border-primary-border data-active:outline-[2.5px] data-active:outline-offset-2 data-active:outline-focus-ring data-active:ring-2 data-active:ring-neutral-bg data-filled:border-neutral-fg data-invalid:border-danger-border data-disabled:bg-neutral-bg-subtle data-disabled:text-neutral-fg-disabled";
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
