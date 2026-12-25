<!--
@demo
title: 自動リサイズ・文字数カウント
-->

<script lang="ts">
  import { Textarea } from "#lib/components/textarea/index.ts";

  let value = $state("");
</script>

<div class="flex max-w-md flex-col gap-2">
  <Textarea
    aria-label="メッセージ"
    autoResize
    bind:value
    maxlength={200}
    placeholder="複数行のメッセージを入力してください..."
  />
  <p class="text-end text-caption text-neutral-fg-muted">{value.length} / 200 文字</p>
</div>
