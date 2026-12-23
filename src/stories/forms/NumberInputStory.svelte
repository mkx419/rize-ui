<script lang="ts">
  import { Label } from "#lib/components/label/index.ts";
  import {
    NumberInput,
    NumberInputControl,
    NumberInputDecrement,
    NumberInputGroup,
    NumberInputIncrement,
  } from "#lib/components/number-input/index.ts";

  interface Props {
    disabled?: boolean;
    step?: number;
  }

  let { disabled = false, step = 1 }: Props = $props();
  let value = $state<number | null>(2);
</script>

<div class="flex flex-col items-start gap-2">
  <Label for="story-number-input">発行部数</Label>
  <NumberInput min={1} max={20} {step} {disabled} bind:value>
    <NumberInputGroup>
      <NumberInputDecrement />
      <NumberInputControl id="story-number-input" />
      <NumberInputIncrement />
    </NumberInputGroup>
  </NumberInput>
  <p class="font-mono text-caption text-neutral-fg-muted">
    現在値: {value ?? "未入力"}
  </p>
</div>
