<script lang="ts">
  import ImageIcon from "@lucide/svelte/icons/image";

  import { AspectRatio } from "#lib/components/aspect-ratio/index.ts";

  interface Props {
    ratio?: number;
  }

  let { ratio = 16 / 9 }: Props = $props();
</script>

<div class="max-w-md">
  <AspectRatio
    {ratio}
    class="rounded-sm border border-neutral-border bg-neutral-bg-subtle"
  >
    <div
      class="flex size-full flex-col items-center justify-center gap-2 text-neutral-fg-muted"
    >
      <ImageIcon aria-hidden="true" class="size-8" />
      <span class="font-mono text-caption">
        比率: {ratio.toFixed(2)}
      </span>
    </div>
  </AspectRatio>
</div>
