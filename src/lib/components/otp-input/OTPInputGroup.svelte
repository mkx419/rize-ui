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
