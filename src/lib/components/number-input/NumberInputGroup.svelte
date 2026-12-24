<!--
@component
`NumberInputGroup` — locale="ja-JP" と増減ステッパーを備えた数値入力。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/number-input
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-numberinput--default
-->

<script module lang="ts">
  const BASE_CLASS = "inline-flex min-h-10 items-stretch overflow-hidden rounded-xs border border-neutral-border-strong bg-neutral-bg transition-colors hover:border-neutral-fg has-[input:focus-visible]:border-primary-border has-[input:focus-visible]:outline-[2.5px] has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-focus-ring has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-neutral-bg data-invalid:border-danger-border data-disabled:border-dashed data-disabled:border-neutral-fg-disabled data-disabled:bg-neutral-bg-subtle data-disabled:[background-image:var(--pattern-hatch-soft)] data-disabled:hover:border-neutral-fg-disabled";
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
