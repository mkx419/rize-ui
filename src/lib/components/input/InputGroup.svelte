<!--
@component
`InputGroup` — テキスト入力およびアドオン構成用コンポーネント。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/input
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-input--playground
-->

<script module lang="ts">
  const BASE_CLASS = "flex w-full items-center gap-1.5 rounded-xs border border-neutral-border-strong bg-neutral-bg px-3 text-ui text-neutral-fg transition-colors hover:border-neutral-fg has-[input:focus-visible]:border-primary-border has-[input:focus-visible]:outline-[2.5px] has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-focus-ring has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-neutral-bg has-[input[data-invalid]]:border-danger-border has-[input[data-invalid]:focus-visible]:outline-danger-border data-disabled:cursor-not-allowed data-disabled:border-dashed data-disabled:border-neutral-fg-disabled data-disabled:bg-neutral-bg-subtle data-disabled:[background-image:var(--pattern-hatch-soft)] data-disabled:font-normal data-disabled:text-neutral-fg-disabled data-disabled:hover:border-neutral-fg-disabled [&_[data-slot=input]]:min-h-9.5 [&_[data-slot=input]]:border-0 [&_[data-slot=input]]:bg-transparent [&_[data-slot=input]]:[background-image:none] [&_[data-slot=input]]:px-0 [&_[data-slot=input]]:shadow-none [&_[data-slot=input]]:outline-none [&_[data-slot=input]]:ring-0";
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
