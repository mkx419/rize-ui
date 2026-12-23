<script lang="ts">
  import { Label } from "#lib/components/label/index.ts";
  import { TimeInput } from "#lib/components/time-input/index.ts";

  interface Props {
    disabled?: boolean;
  }

  let { disabled = false }: Props = $props();
  let value = $state<string | null>("14:30");
</script>

<div class="flex flex-col items-start gap-2">
  <Label for="story-time-input">来庁希望時刻</Label>
  <TimeInput
    id="story-time-input"
    aria-label="来庁希望時刻"
    bind:value
    {disabled}
  />
  <p class="font-mono text-caption text-neutral-fg-muted">
    値: {value ?? "未入力"}
  </p>
</div>
