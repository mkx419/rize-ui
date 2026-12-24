<!--
@component
`NumberInputGroup` — locale="ja-JP" と増減ステッパーを備えた数値入力。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/number-input
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-numberinput--default
-->

<script module lang="ts">
  import {
    COMPOSITE_INPUT_FOCUS_INPUT,
    DISABLED_SURFACE,
  } from "#lib/internal/styles.js";

  const BASE_CLASS =
    "inline-flex min-h-10 items-stretch overflow-hidden rounded-xs border border-neutral-border-strong bg-neutral-bg transition-colors " +
    "hover:border-neutral-fg " +
    "data-invalid:not-data-disabled:border-danger-border " +
    "data-disabled:hover:border-neutral-fg-disabled " +
    COMPOSITE_INPUT_FOCUS_INPUT +
    " " +
    DISABLED_SURFACE;
</script>

<script lang="ts">
  import { NumberInputGroup as UiNumberInputGroup } from "@ui-sdk/svelte/number-input";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiNumberInputGroup> = $props();
</script>

<UiNumberInputGroup class={cn(BASE_CLASS, className)} {...rest} />
