<script lang="ts">
  import Check from "@lucide/svelte/icons/check";
  import X from "@lucide/svelte/icons/x";

  import type { BestPracticeGroup } from "./best-practices.js";

  interface Props {
    title?: string;
    practice: BestPracticeGroup;
  }

  let { title = "ベストプラクティス", practice }: Props = $props();
</script>

<section class="flex flex-col gap-3">
  <h2 class="text-heading font-bold text-neutral-fg">{title}</h2>

  <div class="flex flex-col gap-3">
    <div class="rounded-sm border border-neutral-border bg-neutral-bg-elevated p-5">
      <h3 class="flex items-center gap-2 text-ui font-bold text-success-fg">
        <Check aria-hidden="true" class="size-4 shrink-0" />
        <span>推奨（Do）</span>
      </h3>
      <ul class="mt-3 flex flex-col gap-2 text-ui text-neutral-fg">
        {#each practice.do as item (item)}
          <li class="flex items-start gap-2.5">
            <span class="mt-2 size-1.5 shrink-0 rounded-full bg-success-solid" aria-hidden="true"></span>
            <span>{item}</span>
          </li>
        {/each}
      </ul>
    </div>

    <div class="rounded-sm border border-neutral-border bg-neutral-bg-elevated p-5">
      <h3 class="flex items-center gap-2 text-ui font-bold text-danger-fg">
        <X aria-hidden="true" class="size-4 shrink-0" />
        <span>避けること（Don't）</span>
      </h3>
      <ul class="mt-3 flex flex-col gap-2 text-ui text-neutral-fg">
        {#each practice.dont as item (item)}
          <li class="flex items-start gap-2.5">
            <span class="mt-2 size-1.5 shrink-0 rounded-full bg-danger-solid" aria-hidden="true"></span>
            <span>{item}</span>
          </li>
        {/each}
      </ul>
    </div>
  </div>
</section>
