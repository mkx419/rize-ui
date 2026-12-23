<script module lang="ts">
  import { tv } from "#lib/utils.js";

  const card = /* @__PURE__ */ tv({
    base: "flex flex-col rounded-xl border border-neutral-border bg-neutral-bg-elevated text-neutral-fg",
    variants: {
      elevation: {
        flat: "shadow-none",
        sm: "shadow-xs",
        md: "shadow-sm",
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
