<!--
@component
`Input` — テキスト入力およびアドオン構成用コンポーネント。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/input
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-input--playground
-->

<script module lang="ts">
  import { tv } from "#lib/utils.js";

  const input = /* @__PURE__ */ tv({
    base: [
      "w-full rounded-xs border border-neutral-border-strong bg-neutral-bg text-neutral-fg transition-colors",
      "placeholder:text-neutral-fg-muted",
      "hover:border-neutral-fg",
      "focus-visible:border-primary-border",
      "data-invalid:border-danger-border data-invalid:focus-visible:outline-danger-border",
      "data-readonly:bg-neutral-bg-subtle",
      "data-disabled:cursor-not-allowed data-disabled:border-dashed data-disabled:border-neutral-fg-disabled data-disabled:bg-neutral-bg-subtle data-disabled:[background-image:var(--pattern-hatch-soft)] data-disabled:font-normal data-disabled:text-neutral-fg-disabled data-disabled:placeholder:text-neutral-fg-disabled data-disabled:hover:border-neutral-fg-disabled",
    ],
    variants: {
      size: {
        lg: "min-h-12 px-4 py-2.5 text-body",
        md: "min-h-10 px-3 py-2 text-ui",
        sm: "min-h-8 px-2.5 py-1 text-caption",
      },
    },
    defaultVariants: {
      size: "md",
    },
  });
</script>

<script lang="ts">
  import { Input as UiInput } from "@ui-sdk/svelte/input";

  import type { Props, StrictOmit } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    value = $bindable(),
    size,
    class: className,
    ...rest
  }: StrictOmit<Props<typeof UiInput>, "size"> & {
    size?: "lg" | "md" | "sm";
  } = $props();
</script>

<UiInput
  bind:value
  class={cn(input({ size }), className)}
  {...rest}
/>
