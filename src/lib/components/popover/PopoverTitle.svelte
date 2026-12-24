<!--
@component
`PopoverTitle` — トリガー付近に補足 UI やフォームを重ねるポップオーバー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/popover
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-popover--default
-->

<script module lang="ts">
  const BASE_CLASS = "text-ui font-bold text-neutral-fg";
</script>

<script lang="ts">
  import { PopoverTitle as UiPopoverTitle } from "@ui-sdk/svelte/popover";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiPopoverTitle> = $props();
</script>

<UiPopoverTitle class={cn(BASE_CLASS, className)} {...rest} />
