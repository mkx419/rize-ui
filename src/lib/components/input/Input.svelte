<script module lang="ts">
  import { tv } from "#lib/utils.js";

  const input = /* @__PURE__ */ tv({
    base: [
      "w-full rounded-md border border-neutral-border-strong bg-neutral-bg text-neutral-fg transition-colors",
      "placeholder:text-neutral-fg-muted",
      "hover:border-neutral-fg",
      "focus-visible:border-primary-border",
      "data-invalid:border-danger-border data-invalid:focus-visible:outline-danger-border",
      "data-readonly:bg-neutral-bg-subtle",
      "data-disabled:cursor-not-allowed data-disabled:bg-neutral-bg-subtle data-disabled:text-neutral-fg-disabled data-disabled:opacity-60",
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
