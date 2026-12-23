<script lang="ts">
  import { Rating } from "#lib/components/rating/index.ts";

  interface Props {
    size?: "sm" | "md" | "lg";
    precision?: 1 | 0.5;
    disabled?: boolean;
  }

  let { size = "md", precision = 1, disabled = false }: Props = $props();
  let value = $state<number>(3.5);
</script>

<div class="flex flex-col items-start gap-2">
  <span class="text-label font-bold text-neutral-fg">サービス満足度</span>
  <Rating
    aria-label="サービス満足度"
    max={5}
    {size}
    {precision}
    {disabled}
    bind:value
  />
  <p class="font-mono text-caption text-neutral-fg-muted">評価: {value} / 5</p>
</div>
