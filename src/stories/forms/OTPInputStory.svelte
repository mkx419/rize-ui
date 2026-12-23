<script lang="ts">
  import {
    OTPInput,
    OTPInputGroup,
    OTPInputSeparator,
    OTPInputSlot,
  } from "#lib/components/otp-input/index.ts";

  interface Props {
    disabled?: boolean;
  }

  let { disabled = false }: Props = $props();
  let value = $state("");
</script>

<div class="flex flex-col items-start gap-2">
  <span class="text-label font-bold text-neutral-fg">確認コード（6桁）</span>
  <OTPInput aria-label="確認コード" length={6} bind:value {disabled}>
    <OTPInputGroup>
      <OTPInputSlot index={0} />
      <OTPInputSlot index={1} />
      <OTPInputSlot index={2} />
    </OTPInputGroup>
    <OTPInputSeparator />
    <OTPInputGroup>
      <OTPInputSlot index={3} />
      <OTPInputSlot index={4} />
      <OTPInputSlot index={5} />
    </OTPInputGroup>
  </OTPInput>
  <p class="font-mono text-caption text-neutral-fg-muted">
    入力値: {value || "------"}
  </p>
</div>
