<!--
@component
`Toggle` — 押下状態を保持するトグルボタンおよびトグルグループ。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/toggle
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/actions-toggle--single
-->

<script module lang="ts">
  import { tv } from "#lib/utils.js";

  const toggle = /* @__PURE__ */ tv({
    base: [
      "inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-1.5 rounded-xs border border-transparent font-bold transition-colors",
      "hover:bg-neutral-bg-subtle",
      "data-pressed:bg-primary-bg data-pressed:text-primary-fg",
      "data-disabled:pointer-events-none data-disabled:border-dashed data-disabled:border-neutral-fg-disabled data-disabled:bg-neutral-bg-subtle data-disabled:[background-image:var(--pattern-hatch-soft)] data-disabled:font-normal data-disabled:text-neutral-fg-disabled",
    ],
    variants: {
      variant: {
        default: "bg-transparent text-neutral-fg",
        outline: [
          "border-neutral-border-strong bg-neutral-bg text-neutral-fg",
          "data-pressed:border-primary-border",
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
