<!--
@component
`PopoverDescription` — トリガー付近に補足 UI やフォームを重ねるポップオーバー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/popover
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-popover--default
-->

<script module lang="ts">
  const BASE_CLASS = "mt-1 text-caption text-neutral-fg-muted";
</script>

<script lang="ts">
  import { PopoverDescription as UiPopoverDescription } from "@ui-sdk/svelte/popover";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiPopoverDescription> = $props();
</script>

<UiPopoverDescription
  class={cn(BASE_CLASS, className)}
  {...rest}
/>
