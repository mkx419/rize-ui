<script lang="ts">
  import { Calendar, type CalendarValue } from "#lib/components/calendar/index.ts";

  interface Props {
    mode?: "single" | "range";
    disabled?: boolean;
  }

  let { mode = "single", disabled = false }: Props = $props();
  let value = $state<CalendarValue>(null);
</script>

<div class="flex flex-col items-start gap-3">
  <Calendar aria-label="予約日カレンダー" {mode} {disabled} bind:value />
  <p class="font-mono text-caption text-neutral-fg-muted">
    選択値: {value ? JSON.stringify(value) : "未選択"}
  </p>
</div>
