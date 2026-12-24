<!--
@component
`Accordion` — 見出しトリガーで複数セクションを開閉するアコーディオン。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/accordion
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-accordion--single
-->

<script module lang="ts">
  const BASE_CLASS = "flex w-full flex-col divide-y divide-neutral-border border-y border-neutral-border";
</script>

<script lang="ts">
  import { Accordion as UiAccordion } from "@ui-sdk/svelte/accordion";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    value = $bindable(),
    class: className,
    ...rest
  }: Props<typeof UiAccordion> = $props();
</script>

<UiAccordion bind:value class={cn(BASE_CLASS, className)} {...rest} />
