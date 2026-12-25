<!--
@demo
title: 確定プログレスバー
-->

<script lang="ts">
  import { Button } from "#lib/components/button/index.ts";
  import {
    Progress,
    ProgressIndicator,
    ProgressLabel,
    ProgressTrack,
    ProgressValue,
  } from "#lib/components/progress/index.ts";

  let value = $state(65);
</script>

<div class="flex max-w-md flex-col gap-4">
  <Progress {value}>
    <div class="flex items-center justify-between gap-2">
      <ProgressLabel>ファイルアップロード進捗</ProgressLabel>
      <ProgressValue />
    </div>
    <ProgressTrack><ProgressIndicator /></ProgressTrack>
  </Progress>

  <div class="flex gap-2">
    <Button size="sm" variant="secondary" onclick={() => (value = Math.max(0, value - 15))}>
      -15%
    </Button>
    <Button size="sm" variant="secondary" onclick={() => (value = Math.min(100, value + 15))}>
      +15%
    </Button>
  </div>
</div>
