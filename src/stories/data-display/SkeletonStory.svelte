<script lang="ts">
  import { Skeleton } from "#lib/components/skeleton/index.ts";
</script>

<div class="flex max-w-md flex-col gap-6">
  <div class="flex items-center gap-4">
    <Skeleton class="size-12 shrink-0 rounded-full" />
    <div class="flex flex-1 flex-col gap-2">
      <Skeleton class="h-4 w-3/4" />
      <Skeleton class="h-3.5 w-1/2" />
    </div>
  </div>
  <div class="flex flex-col gap-3 rounded-xl border border-neutral-border p-4">
    <Skeleton class="h-32 w-full rounded-lg" />
    <Skeleton class="h-4 w-2/3" />
    <Skeleton class="h-3.5 w-full" />
    <Skeleton class="h-3.5 w-4/5" />
  </div>
</div>
