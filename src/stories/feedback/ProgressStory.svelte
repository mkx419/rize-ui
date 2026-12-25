<script lang="ts">
  import { Button } from "#lib/components/button/index.ts";
  import {
    Progress,
    ProgressIndicator,
    ProgressLabel,
    ProgressTrack,
    ProgressValue,
  } from "#lib/components/progress/index.ts";

  interface Props {
    value?: number;
    indeterminate?: boolean;
  }

  let { value = 65, indeterminate = false }: Props = $props();
  let current = $derived(value);
</script>

<div class="flex max-w-md flex-col gap-4">
  <Progress value={indeterminate ? null : current}>
    <div class="flex items-center justify-between gap-2">
      <ProgressLabel>
        {indeterminate ? "サーバーへ接続中..." : "ファイルアップロード進捗"}
      </ProgressLabel>
      {#if !indeterminate}
        <ProgressValue />
      {/if}
    </div>
    <ProgressTrack>
      <ProgressIndicator />
    </ProgressTrack>
  </Progress>

  {#if !indeterminate}
    <div class="flex gap-2">
      <Button size="sm" variant="secondary" onclick={() => (current = Math.max(0, current - 15))}>
        -15%
      </Button>
      <Button size="sm" variant="secondary" onclick={() => (current = Math.min(100, current + 15))}>
        +15%
      </Button>
    </div>
  {/if}
</div>
