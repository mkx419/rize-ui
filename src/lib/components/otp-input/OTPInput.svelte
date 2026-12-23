<script module lang="ts">
  const BASE_CLASS = "inline-flex items-center gap-2 data-disabled:opacity-60";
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
