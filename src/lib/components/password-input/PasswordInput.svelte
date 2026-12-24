<!--
@component
`PasswordInput` — 表示／非表示トグルを内蔵したパスワード入力。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/password-input
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-passwordinput--default
-->

<script module lang="ts">
  const BASE_CLASS = "flex min-h-10 w-full items-center gap-1.5 rounded-xs border border-neutral-border-strong bg-neutral-bg px-3 text-ui text-neutral-fg transition-colors hover:border-neutral-fg has-[input:focus-visible]:border-primary-border has-[input:focus-visible]:outline-[2.5px] has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-focus-ring has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-neutral-bg data-invalid:border-danger-border data-disabled:cursor-not-allowed data-disabled:border-dashed data-disabled:border-neutral-fg-disabled data-disabled:bg-neutral-bg-subtle data-disabled:[background-image:var(--pattern-hatch-soft)] data-disabled:font-normal data-disabled:text-neutral-fg-disabled data-disabled:hover:border-neutral-fg-disabled";
</script>

<script lang="ts">
  import { PasswordInput as UiPasswordInput } from "@ui-sdk/svelte/password-input";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    value = $bindable(),
    visible = $bindable(),
    class: className,
    ...rest
  }: Props<typeof UiPasswordInput> = $props();
</script>

<UiPasswordInput
  bind:value
  bind:visible
  class={cn(BASE_CLASS, className)}
  {...rest}
/>
