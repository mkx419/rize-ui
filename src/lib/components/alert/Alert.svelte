<!--
@component
`Alert` — info / success / warning / danger / neutral の状態通知アラート。

- Category: Feedback
- Docs: https://mkx419.github.io/rize-ui/components/alert/
-->

<script module lang="ts">
  import { tv } from "#lib/utils.js";

  const alert = /* @__PURE__ */ tv({
    base: "flex items-start gap-3 rounded-sm border p-4 text-ui",
    variants: {
      /** 枠線重視（outline）か淡い背景付き（subtle）かの視覚スタイル。 */
      variant: {
        outline: "bg-neutral-bg",
        subtle: "",
      },
      /** 通知の意味に応じたセマンティックカラー。danger / warning 時は role="alert" を自動付与します。 */
      color: {
        neutral: "",
        info: "",
        success: "",
        warning: "",
        danger: "",
      },
    },
    compoundVariants: [
      {
        variant: "outline",
        color: "neutral",
        class: "border-neutral-border-strong text-neutral-fg",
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
      {
        variant: "subtle",
        color: "neutral",
        class: "border-neutral-border bg-neutral-bg-subtle text-neutral-fg",
      },
      {
        variant: "subtle",
        color: "info",
        class: "border-info-border/35 bg-info-bg text-info-fg",
      },
      {
        variant: "subtle",
        color: "success",
        class: "border-success-border/35 bg-success-bg text-success-fg",
      },
      {
        variant: "subtle",
        color: "warning",
        class: "border-warning-border/40 bg-warning-bg text-warning-fg",
      },
      {
        variant: "subtle",
        color: "danger",
        class: "border-danger-border/35 bg-danger-bg text-danger-fg",
      },
    ],
    defaultVariants: {
      variant: "outline",
      color: "info",
    },
  });
</script>

<script lang="ts">
  import CircleCheck from "@lucide/svelte/icons/circle-check";
  import CircleX from "@lucide/svelte/icons/circle-x";
  import Info from "@lucide/svelte/icons/info";
  import TriangleExclamationPoint from "@lucide/svelte/icons/triangle-exclamation-point";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import type { VariantProps } from "tailwind-variants/lite";

  import { cn } from "#lib/utils.js";

  interface Props
    extends Omit<HTMLAttributes<HTMLDivElement>, "color">,
      VariantProps<typeof alert> {
    children?: Snippet;
  }

  let {
    variant = "outline",
    color = "info",
    role,
    class: className,
    children,
    ...rest
  }: Props = $props();

  const resolvedRole = $derived(
    role ?? (color === "danger" || color === "warning" ? "alert" : "status"),
  );
</script>

<div
  data-slot="alert"
  role={resolvedRole}
  class={cn(alert({ variant, color }), className)}
  {...rest}
>
  {#if color === "success"}
    <CircleCheck aria-hidden="true" class="mt-0.5 size-5 shrink-0" />
  {:else if color === "warning"}
    <TriangleExclamationPoint aria-hidden="true" class="mt-0.5 size-5 shrink-0" />
  {:else if color === "danger"}
    <CircleX aria-hidden="true" class="mt-0.5 size-5 shrink-0" />
  {:else}
    <Info aria-hidden="true" class="mt-0.5 size-5 shrink-0" />
  {/if}
  <div class="flex min-w-0 flex-1 flex-col gap-1">
    {@render children?.()}
  </div>
</div>
