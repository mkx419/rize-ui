<!--
@demo
title: トグルグループ
order: 2
-->

<script lang="ts">
  import { Toggle, ToggleGroup } from "#lib/components/toggle/index.ts";

  let selected = $state<string[]>(["bold"]);
</script>

<div class="flex flex-col items-start gap-3">
  <ToggleGroup multiple bind:value={selected} aria-label="書式設定">
    <Toggle value="bold">太字</Toggle>
    <Toggle value="italic">斜体</Toggle>
    <Toggle value="underline">下線</Toggle>
  </ToggleGroup>
  <p class="text-caption text-neutral-fg-muted">
    選択中: {selected.length ? selected.join(", ") : "なし"}
  </p>
</div>
