<!--
@component
`Textarea` — autoResize やバリデーション状態に対応する複数行テキスト入力。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/textarea
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-textarea--playground
-->

<script module lang="ts">
  import { tv } from "#lib/utils.js";

  const textarea = /* @__PURE__ */ tv({
    base: [
      "w-full min-h-24 rounded-xs border border-neutral-border-strong bg-neutral-bg text-neutral-fg transition-colors",
      "placeholder:text-neutral-fg-muted",
      "hover:border-neutral-fg",
      "focus-visible:border-primary-border",
      "data-invalid:border-danger-border data-invalid:focus-visible:outline-danger-border",
      "data-readonly:bg-neutral-bg-subtle",
      "data-disabled:cursor-not-allowed data-disabled:border-dashed data-disabled:border-neutral-fg-disabled data-disabled:bg-neutral-bg-subtle data-disabled:[background-image:var(--pattern-hatch-soft)] data-disabled:font-normal data-disabled:text-neutral-fg-disabled data-disabled:placeholder:text-neutral-fg-disabled data-disabled:hover:border-neutral-fg-disabled",
    ],
    variants: {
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
