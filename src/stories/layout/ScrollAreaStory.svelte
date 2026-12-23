<script lang="ts">
  import {
    ScrollArea,
    ScrollAreaContent,
    ScrollAreaScrollbar,
    ScrollAreaViewport,
  } from "#lib/components/scroll-area/index.ts";
  import { Separator } from "#lib/components/separator/index.ts";

  const tags = Array.from({ length: 24 }, (_, i) => `v1.${i}.0 — 更新履歴エントリ`);
</script>

<ScrollArea
  class="h-64 w-72 rounded-xl border border-neutral-border bg-neutral-bg-elevated"
>
  <ScrollAreaViewport class="p-4">
    <ScrollAreaContent>
      <h4 class="mb-3 text-ui font-bold text-neutral-fg">リリース一覧</h4>
      {#each tags as tag, i (tag)}
        <div class="py-1.5 text-ui text-neutral-fg">{tag}</div>
        {#if i < tags.length - 1}
          <Separator />
        {/if}
      {/each}
    </ScrollAreaContent>
  </ScrollAreaViewport>
  <ScrollAreaScrollbar orientation="vertical" />
</ScrollArea>
