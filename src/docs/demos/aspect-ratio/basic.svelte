<!--
@demo
title: 16:9 コンテナ
-->

<script lang="ts">
  import ImageIcon from "@lucide/svelte/icons/image";

  import { AspectRatio } from "#lib/components/aspect-ratio/index.ts";
</script>

<div class="max-w-md">
  <AspectRatio
    ratio={16 / 9}
    class="rounded-sm border border-neutral-border bg-neutral-bg-subtle"
  >
    <div class="flex size-full flex-col items-center justify-center gap-2 text-neutral-fg-muted">
      <ImageIcon aria-hidden="true" class="size-8" />
      <span class="font-mono text-caption">16 : 9</span>
    </div>
  </AspectRatio>
</div>
