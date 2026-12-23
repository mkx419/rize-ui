<script lang="ts">
  import { DateInput } from "#lib/components/date-input/index.ts";
  import { Label } from "#lib/components/label/index.ts";

  interface Props {
    disabled?: boolean;
  }

  let { disabled = false }: Props = $props();
  let value = $state<string | null>("2026-04-01");
</script>

<div class="flex flex-col items-start gap-2">
  <Label for="story-date-input">申請予定日</Label>
  <DateInput
    id="story-date-input"
    aria-label="申請予定日"
    bind:value
    {disabled}
  />
  <p class="font-mono text-caption text-neutral-fg-muted">
    値: {value ?? "未入力"}
  </p>
</div>
