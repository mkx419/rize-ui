<script lang="ts">
  import { Button } from "#lib/components/button/index.ts";
  import { Spinner } from "#lib/components/spinner/index.ts";

  interface Props {
    mode?: "all" | "single";
    size?: "sm" | "md" | "lg";
  }

  let { mode = "all", size = "md" }: Props = $props();
</script>

{#if mode === "all"}
  <div class="flex flex-wrap items-center gap-6">
    <div class="flex items-center gap-2">
      <Spinner size="sm" />
      <span class="text-caption text-neutral-fg-muted">sm</span>
    </div>
    <div class="flex items-center gap-2">
      <Spinner size="md" />
      <span class="text-caption text-neutral-fg-muted">md</span>
    </div>
    <div class="flex items-center gap-2">
      <Spinner size="lg" />
      <span class="text-caption text-neutral-fg-muted">lg</span>
    </div>
    <Button disabled>
      <Spinner size="sm" class="text-current" />
      送信中…
    </Button>
  </div>
{:else}
  <Spinner {size} />
{/if}
