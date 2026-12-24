<!--
@component
`PopoverTrigger` — トリガー付近に補足 UI やフォームを重ねるポップオーバー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/popover
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-popover--default
-->

<script lang="ts">
  import { PopoverTrigger as UiPopoverTrigger } from "@ui-sdk/svelte/popover";

  import { buttonVariants } from "#lib/components/button/variants.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    variant,
    color,
    size,
    class: className,
    render,
    ...rest
  }: Props<typeof UiPopoverTrigger, typeof buttonVariants> = $props();
</script>

<UiPopoverTrigger
  {render}
  class={render ? className : cn(buttonVariants({ variant, color, size }), className)}
  {...rest}
/>
