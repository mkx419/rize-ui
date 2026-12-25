<!--
@demo
title: 6 桁コード入力
-->

<script lang="ts">
  import {
    OTPInput,
    OTPInputGroup,
    OTPInputSeparator,
    OTPInputSlot,
  } from "#lib/components/otp-input/index.ts";

  let value = $state("");
</script>

<div class="flex flex-col items-start gap-2">
  <OTPInput aria-label="確認コード" length={6} bind:value>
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
  <p class="font-mono text-caption text-neutral-fg-muted">入力値: {value || "------"}</p>
</div>
