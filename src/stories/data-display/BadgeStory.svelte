<script lang="ts">
  import { Badge } from "#lib/components/badge/index.ts";

  interface Props {
    mode?: "playground" | "matrix" | "dot";
    variant?: "subtle" | "solid" | "outline" | "dot";
    color?: "neutral" | "primary" | "info" | "success" | "warning" | "danger";
    size?: "md" | "sm";
    dot?: boolean;
    label?: string;
  }

  let {
    mode = "playground",
    variant = "subtle",
    color = "primary",
    size = "md",
    dot = false,
    label = "承認済",
  }: Props = $props();

  const colors = [
    { key: "neutral", label: "下書き" },
    { key: "primary", label: "公開中" },
    { key: "info", label: "審査中" },
    { key: "success", label: "承認済" },
    { key: "warning", label: "要確認" },
    { key: "danger", label: "差戻し" },
  ] as const;
  const variants = ["subtle", "solid", "outline", "dot"] as const;
</script>

{#if mode === "dot"}
  <div class="flex flex-wrap items-center gap-2">
    {#each colors as c (c.key)}
      <Badge variant="dot" color={c.key}>{c.label}</Badge>
    {/each}
  </div>
{:else if mode === "matrix"}
  <div class="flex flex-col gap-3">
    {#each variants as v (v)}
      <div class="flex flex-wrap items-center gap-2">
        <span class="w-16 font-mono text-caption text-neutral-fg-muted">{v}</span>
        {#each colors as c (c.key)}
          <Badge variant={v} color={c.key}>{c.label}</Badge>
        {/each}
      </div>
    {/each}
  </div>
{:else}
  <Badge {variant} {color} {size} {dot}>{label}</Badge>
{/if}
