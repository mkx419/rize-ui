<script module lang="ts">
  import { tv } from "#lib/utils.js";

  const radioGroup = /* @__PURE__ */ tv({
    base: "flex gap-3",
    variants: {
      orientation: {
        vertical: "flex-col",
        horizontal: "flex-row flex-wrap items-center gap-5",
      },
    },
    defaultVariants: {
      orientation: "vertical",
    },
  });
</script>

<script lang="ts">
  import { RadioGroup as UiRadioGroup } from "@ui-sdk/svelte/radio";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    value = $bindable(),
    orientation,
    class: className,
    ...rest
  }: Props<typeof UiRadioGroup, typeof radioGroup> = $props();
</script>

<UiRadioGroup
  bind:value
  class={cn(radioGroup({ orientation }), className)}
  {...rest}
/>
