<!--
@component
`AccordionItem` — 見出しトリガーで複数セクションを開閉するアコーディオン。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/accordion
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-accordion--single
-->

<script module lang="ts">
  const BASE_CLASS = "flex flex-col";
</script>

<script lang="ts">
  import { AccordionItem as UiAccordionItem } from "@ui-sdk/svelte/accordion";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiAccordionItem> = $props();
</script>

<UiAccordionItem class={cn(BASE_CLASS, className)} {...rest} />
