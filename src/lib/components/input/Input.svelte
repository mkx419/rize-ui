<!--
@component
`Input` — テキスト入力と前後アドオン（InputGroup）・クリアボタン（InputClear）を備えた入力コンポーネント。

- Category: Forms
- UI SDK: https://ui-sdk.dev/docs/svelte/components/input
- Docs: https://mkx419.github.io/rize-ui/components/input/
-->

<script module lang="ts">
  import { DISABLED_INPUT } from "#lib/internal/styles.js";
  import { tv } from "#lib/utils.js";

  const input = /* @__PURE__ */ tv({
    base: [
      "w-full rounded-xs border border-neutral-border-strong bg-neutral-bg text-neutral-fg transition-colors",
      "placeholder:text-neutral-fg-muted",
      "hover:border-neutral-fg",
      "focus-visible:border-primary-border",
      "data-invalid:not-data-disabled:border-danger-border data-invalid:focus-visible:outline-danger-border",
      "data-readonly:bg-neutral-bg-subtle",
      DISABLED_INPUT,
    ],
    variants: {
      /** 入力欄の高さ・余白サイズ。 */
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
  import type { VariantProps } from "tailwind-variants/lite";

  import type { Props, StrictOmit } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    value = $bindable(),
    size,
    class: className,
    ...rest
  }: StrictOmit<Props<typeof UiInput>, "size"> & VariantProps<typeof input> =
    $props();
</script>

<UiInput
  bind:value
  class={cn(input({ size }), className)}
  {...rest}
/>
