<!--
@component
`Badge` — テーブル行やカード内の状態（公開中・処理中・完了・エラーなど）を識別するステータスバッジ。

- Category: Data Display
- Docs: https://mkx419.github.io/rize-ui/components/badge/
-->

<script module lang="ts">
  import { tv } from "#lib/utils.js";

  const badge = /* @__PURE__ */ tv({
    base: "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xs border border-transparent font-bold whitespace-nowrap",
    variants: {
      /** 視覚スタイル。高密度な一覧では dot を推奨します。 */
      variant: {
        subtle: "",
        solid: "",
        outline: "bg-neutral-bg",
        dot: "border-neutral-border bg-neutral-bg-subtle text-neutral-fg",
      },
      /** 状態の意味に対応するセマンティックカラー。 */
      color: {
        neutral: "",
        primary: "",
        info: "",
        success: "",
        warning: "",
        danger: "",
      },
      /** バッジの余白サイズ。 */
      size: {
        md: "px-2.5 py-0.5 text-caption",
        sm: "px-2 py-0.5 text-caption",
      },
    },
    compoundVariants: [
      {
        variant: "subtle",
        color: "neutral",
        class: "border-neutral-border bg-neutral-bg-subtle text-neutral-fg",
      },
      {
        variant: "subtle",
        color: "primary",
        class: "border-primary-border/30 bg-primary-bg text-primary-fg",
      },
      {
        variant: "subtle",
        color: "info",
        class: "border-info-border/30 bg-info-bg text-info-fg",
      },
      {
        variant: "subtle",
        color: "success",
        class: "border-success-border/30 bg-success-bg text-success-fg",
      },
      {
        variant: "subtle",
        color: "warning",
        class: "border-warning-border/40 bg-warning-bg text-warning-fg",
      },
      {
        variant: "subtle",
        color: "danger",
        class: "border-danger-border/30 bg-danger-bg text-danger-fg",
      },
      {
        variant: "solid",
        color: "neutral",
        class: "bg-neutral-fg text-neutral-bg",
      },
      {
        variant: "solid",
        color: "primary",
        class: "bg-primary-solid text-primary-on-solid",
      },
      {
        variant: "solid",
        color: "info",
        class: "bg-info-solid text-info-on-solid",
      },
      {
        variant: "solid",
        color: "success",
        class: "bg-success-solid text-success-on-solid",
      },
      {
        variant: "solid",
        color: "warning",
        class: "bg-warning-solid text-warning-on-solid",
      },
      {
        variant: "solid",
        color: "danger",
        class: "bg-danger-solid text-danger-on-solid",
      },
      {
        variant: "outline",
        color: "neutral",
        class: "border-neutral-border-strong text-neutral-fg",
      },
      {
        variant: "outline",
        color: "primary",
        class: "border-primary-border text-primary-fg",
      },
      {
        variant: "outline",
        color: "info",
        class: "border-info-border text-info-fg",
      },
      {
        variant: "outline",
        color: "success",
        class: "border-success-border text-success-fg",
      },
      {
        variant: "outline",
        color: "warning",
        class: "border-warning-border text-warning-fg",
      },
      {
        variant: "outline",
        color: "danger",
        class: "border-danger-border text-danger-fg",
      },
    ],
    defaultVariants: {
      variant: "subtle",
      color: "neutral",
      size: "md",
    },
  });

  const badgeDot = /* @__PURE__ */ tv({
    base: "size-1.5 shrink-0 rounded-full",
    variants: {
      color: {
        neutral: "bg-neutral-fg-muted",
        primary: "bg-primary-solid",
        info: "bg-info-solid",
        success: "bg-success-solid",
        warning: "bg-warning-solid",
        danger: "bg-danger-solid",
      },
    },
    defaultVariants: {
      color: "neutral",
    },
  });
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import type { VariantProps } from "tailwind-variants/lite";

  import { cn } from "#lib/utils.js";

  interface Props
    extends Omit<HTMLAttributes<HTMLSpanElement>, "color">,
      VariantProps<typeof badge> {
    /** ステータスドットを表示します（variant 省略時は variant="dot" になります）。 */
    dot?: boolean;
    children?: Snippet;
  }

  let {
    variant,
    color,
    size,
    dot = false,
    class: className,
    children,
    ...rest
  }: Props = $props();

  const resolvedVariant = $derived(variant ?? (dot ? "dot" : "subtle"));
  const showDot = $derived(resolvedVariant === "dot" || dot);
</script>

<span
  data-slot="badge"
  class={cn(badge({ variant: resolvedVariant, color, size }), className)}
  {...rest}
>
  {#if showDot}
    <span
      aria-hidden="true"
      class={resolvedVariant === "solid"
        ? "size-1.5 shrink-0 rounded-full bg-current"
        : badgeDot({ color })}
    ></span>
  {/if}
  {@render children?.()}
</span>
