<!--
@component
`InputGroup` — テキスト入力およびアドオン構成用コンポーネント。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/input
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-input--playground
-->

<script module lang="ts">
  import {
    COMPOSITE_INPUT_FOCUS_INPUT,
    DISABLED_CONTROL,
  } from "#lib/internal/styles.js";

  const BASE_CLASS =
    "flex w-full items-center gap-1.5 rounded-xs border border-neutral-border-strong bg-neutral-bg px-3 " +
    "text-ui text-neutral-fg transition-colors " +
    "hover:border-neutral-fg " +
    "has-[input[data-invalid]]:not-data-disabled:border-danger-border " +
    "has-[input[data-invalid]:focus-visible]:outline-danger-border " +
    "data-disabled:font-normal " +
    "[&_[data-slot=input]]:min-h-9.5 [&_[data-slot=input]]:border-0 [&_[data-slot=input]]:bg-transparent " +
    "[&_[data-slot=input]]:[background-image:none] [&_[data-slot=input]]:px-0 " +
    "[&_[data-slot=input]]:shadow-none [&_[data-slot=input]]:outline-none [&_[data-slot=input]]:ring-0 " +
    COMPOSITE_INPUT_FOCUS_INPUT +
    " " +
    DISABLED_CONTROL;
</script>

<script lang="ts">
  import { InputGroup as UiInputGroup } from "@ui-sdk/svelte/input";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiInputGroup> = $props();
</script>

<UiInputGroup class={cn(BASE_CLASS, className)} {...rest} />
