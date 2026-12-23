<script lang="ts">
  import {
    DatePicker,
    type DatePickerValue,
  } from "#lib/components/date-picker/index.ts";

  interface Props {
    disabled?: boolean;
  }

  let { disabled = false }: Props = $props();
  let value = $state<DatePickerValue>(null);
</script>

<div class="flex flex-col items-start gap-2">
  <span class="text-label font-bold text-neutral-fg">来庁予約日</span>
  <DatePicker
    inputLabel="来庁予約日"
    showHint
    bind:value
    {disabled}
  />
  <p class="font-mono text-caption text-neutral-fg-muted">
    選択値: {value ? JSON.stringify(value) : "未選択"}
  </p>
</div>
