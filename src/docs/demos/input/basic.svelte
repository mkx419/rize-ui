<!--
@demo
title: サイズと無効状態
order: 1
-->

<script lang="ts">
  import { Input } from "#lib/components/input/index.ts";
</script>

<div class="flex max-w-md flex-col gap-3">
  <Input size="lg" aria-label="Large" placeholder="Large (lg)" />
  <Input size="md" aria-label="Medium" placeholder="Medium (md)" />
  <Input size="sm" aria-label="Small" placeholder="Small (sm)" />
  <Input disabled aria-label="Disabled" defaultValue="無効状態" />
</div>
