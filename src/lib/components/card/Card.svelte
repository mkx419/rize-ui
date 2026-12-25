<!--
@component
`Card` — ヘッダー・本文・フッターを構造化するフラットなサーフェスカード。

- Category: Layout
- Docs: https://mkx419.github.io/rize-ui/components/card/
-->

<script module lang="ts">
  import { tv } from "#lib/utils.js";

  const card = /* @__PURE__ */ tv({
    base: "flex flex-col rounded-sm border border-neutral-border bg-neutral-bg-elevated text-neutral-fg",
    variants: {
      /** 枠線のコントラスト強度。 */
      elevation: {
        flat: "shadow-none",
        sm: "shadow-none border-neutral-border-strong/60",
        md: "shadow-none border-neutral-border-strong",
      },
    },
    defaultVariants: {
      elevation: "flat",
    },
  });
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import type { VariantProps } from "tailwind-variants/lite";

  import { cn } from "#lib/utils.js";

  interface Props
    extends HTMLAttributes<HTMLDivElement>,
      VariantProps<typeof card> {
    children?: Snippet;
  }

  let {
    elevation,
    class: className,
    children,
    ...rest
  }: Props = $props();
</script>

<div
  data-slot="card"
  class={cn(card({ elevation }), className)}
  {...rest}
>
  {@render children?.()}
</div>
