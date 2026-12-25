<!--
@component
`Textarea` — autoResize やバリデーション状態に対応する複数行テキスト入力。

- Category: Forms
- UI SDK: https://ui-sdk.dev/docs/svelte/components/textarea
- Docs: https://mkx419.github.io/rize-ui/components/textarea/
-->

<script module lang="ts">
  import { DISABLED_INPUT } from "#lib/internal/styles.js";
  import { tv } from "#lib/utils.js";

  const textarea = /* @__PURE__ */ tv({
    base: [
      "w-full min-h-24 rounded-xs border border-neutral-border-strong bg-neutral-bg text-neutral-fg transition-colors",
      "placeholder:text-neutral-fg-muted",
      "hover:border-neutral-fg",
      "focus-visible:border-primary-border",
      "data-invalid:not-data-disabled:border-danger-border data-invalid:focus-visible:outline-danger-border",
      "data-readonly:bg-neutral-bg-subtle",
      DISABLED_INPUT,
    ],
    variants: {
      /** テキストエリアの文字サイズ・余白サイズ。 */
      size: {
        lg: "px-4 py-3 text-body",
        md: "px-3 py-2.5 text-ui",
        sm: "px-2.5 py-2 text-caption",
      },
    },
    defaultVariants: {
      size: "md",
    },
  });
</script>

<script lang="ts">
  import { Textarea as UiTextarea } from "@ui-sdk/svelte/textarea";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    value = $bindable(),
    size,
    class: className,
    ...rest
  }: Props<typeof UiTextarea, typeof textarea> = $props();
</script>

<UiTextarea
  bind:value
  class={cn(textarea({ size }), className)}
  {...rest}
/>
