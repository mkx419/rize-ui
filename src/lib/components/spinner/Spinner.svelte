<!--
@component
`Spinner` — 処理中を示すアクセシブルなローディングスピナー。

- Category: Feedback
- Docs: https://mkx419.github.io/rize-ui/components/spinner/
-->

<script module lang="ts">
  import { tv } from "#lib/utils.js";

  const spinner = /* @__PURE__ */ tv({
    base: "inline-flex items-center justify-center text-primary-fg",
    variants: {
      /** スピナーアイコンのサイズ。 */
      size: {
        sm: "[&>svg]:size-4",
        md: "[&>svg]:size-5",
        lg: "[&>svg]:size-7",
      },
    },
    defaultVariants: {
      size: "md",
    },
  });
</script>

<script lang="ts">
  import LoaderCircle from "@lucide/svelte/icons/loader-circle";
  import type { HTMLAttributes } from "svelte/elements";
  import type { VariantProps } from "tailwind-variants/lite";

  import { cn } from "#lib/utils.js";

  interface Props
    extends HTMLAttributes<HTMLSpanElement>,
      VariantProps<typeof spinner> {
    /** スクリーンリーダー向けに読み上げる状態ラベル（`aria-label`）。 */
    label?: string;
  }

  let {
    size,
    label = "読み込み中",
    class: className,
    ...rest
  }: Props = $props();
</script>

<span
  data-slot="spinner"
  role="status"
  aria-label={label}
  class={cn(spinner({ size }), className)}
  {...rest}
>
  <LoaderCircle aria-hidden="true" class="animate-spin motion-reduce:animate-none" />
</span>
