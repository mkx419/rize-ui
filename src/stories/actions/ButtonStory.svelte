<script lang="ts">
  import { Button } from "#lib/components/button/index.ts";

  interface Props {
    variant?: "solid" | "subtle" | "outline" | "text";
    color?: "neutral" | "primary" | "danger";
    size?: "lg" | "md" | "sm";
    disabled?: boolean;
    label?: string;
    showMatrix?: boolean;
  }

  let {
    variant = "solid",
    color = "primary",
    size = "md",
    disabled = false,
    label = "保存する",
    showMatrix = false,
  }: Props = $props();
</script>

{#if showMatrix}
  <div class="flex flex-col gap-6">
    <div class="flex flex-wrap items-center gap-2">
      <Button variant="solid" color="primary" size="lg">申請する (lg)</Button>
      <Button variant="solid" color="primary" size="md">保存する (md)</Button>
      <Button variant="solid" color="primary" size="sm">実行 (sm)</Button>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <Button variant="solid" color="primary">Primary Solid</Button>
      <Button variant="solid" color="danger">Danger Solid</Button>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <Button variant="subtle" color="neutral">Neutral Subtle</Button>
      <Button variant="subtle" color="primary">Primary Subtle</Button>
      <Button variant="subtle" color="danger">Danger Subtle</Button>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <Button variant="outline" color="neutral">Neutral Outline</Button>
      <Button variant="outline" color="primary">Primary Outline</Button>
      <Button variant="outline" color="danger">Danger Outline</Button>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <Button variant="text" color="neutral">Neutral Text</Button>
      <Button variant="text" color="primary">Primary Text</Button>
      <Button variant="text" color="danger">Danger Text</Button>
      <Button variant="solid" color="primary" disabled>無効状態</Button>
    </div>
  </div>
{:else}
  <Button {variant} {color} {size} {disabled}>{label}</Button>
{/if}
