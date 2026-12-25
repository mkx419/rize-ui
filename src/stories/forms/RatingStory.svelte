<script lang="ts">
  import { Rating } from "#lib/components/rating/index.ts";

  interface Props {
    size?: "sm" | "md" | "lg";
    step?: 1 | 0.5;
    disabled?: boolean;
  }

  let { size = "md", step = 1, disabled = false }: Props = $props();
  let value = $derived<number | null>(step === 0.5 ? 3.5 : 3);
</script>

<div class="flex flex-col items-start gap-2">
  <span class="text-label font-bold text-neutral-fg">サービス満足度</span>
  <Rating
    aria-label="サービス満足度"
    max={5}
    {size}
    {step}
    {disabled}
    bind:value
  />
  <p class="font-mono text-caption text-neutral-fg-muted">
    評価: {value ?? 0} / 5
  </p>
</div>
