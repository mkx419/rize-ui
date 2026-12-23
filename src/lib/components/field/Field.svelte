<script module lang="ts">
  import { tv } from "#lib/utils.js";

  const field = /* @__PURE__ */ tv({
    base: "flex min-w-0 data-disabled:opacity-60",
    variants: {
      orientation: {
        vertical: "flex-col gap-1.5",
        horizontal: "flex-row items-start gap-2.5",
      },
    },
    defaultVariants: {
      orientation: "vertical",
    },
  });
</script>

<script lang="ts">
  import { Field as UiField } from "@ui-sdk/svelte/field";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    orientation,
    class: className,
    ...rest
  }: Props<typeof UiField, typeof field> = $props();
</script>

<UiField class={cn(field({ orientation }), className)} {...rest} />
