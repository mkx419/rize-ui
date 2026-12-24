<!--
@component
`Toggle` — 押下状態を保持するトグルボタンおよびトグルグループ。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/toggle
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/actions-toggle--single
-->

<script module lang="ts">
  import { DISABLED_INTERACTIVE } from "#lib/internal/styles.js";
  import { tv } from "#lib/utils.js";

  const toggle = /* @__PURE__ */ tv({
    base: [
      "inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-1.5 rounded-xs border border-transparent font-medium transition-colors",
      "hover:bg-neutral-bg-subtle",
      "data-pressed:not-data-disabled:bg-primary-bg data-pressed:not-data-disabled:text-primary-fg",
      DISABLED_INTERACTIVE,
    ],
    variants: {
      variant: {
        default: "bg-transparent text-neutral-fg",
        outline: [
          "border-neutral-border bg-neutral-bg text-neutral-fg hover:border-neutral-border-strong",
          "data-pressed:not-data-disabled:border-primary-border",
        ],
      },
      size: {
        lg: "min-h-11 px-4 text-body",
        md: "min-h-9 px-3 text-ui",
        sm: "min-h-8 px-2.5 text-caption",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  });
</script>

<script lang="ts">
  import { Toggle as UiToggle } from "@ui-sdk/svelte/toggle";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    pressed = $bindable(),
    variant,
    size,
    class: className,
    ...rest
  }: Props<typeof UiToggle, typeof toggle> = $props();
</script>

<UiToggle
  bind:pressed
  class={cn(toggle({ variant, size }), className)}
  {...rest}
/>
