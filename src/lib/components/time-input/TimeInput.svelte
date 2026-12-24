<!--
@component
`TimeInput` — locale="ja-JP"・24 時間表記デフォルトのセグメント時刻入力。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/time-input
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-timeinput--default
-->

<script module lang="ts">
  const BASE_CLASS = "inline-flex min-h-10 items-center gap-0.5 rounded-xs border border-neutral-border-strong bg-neutral-bg px-3 py-2 font-mono text-ui text-neutral-fg transition-colors hover:border-neutral-fg has-[:focus-visible]:border-primary-border has-[:focus-visible]:outline-[2.5px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-focus-ring has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-neutral-bg data-invalid:border-danger-border data-disabled:cursor-not-allowed data-disabled:border-dashed data-disabled:border-neutral-fg-disabled data-disabled:bg-neutral-bg-subtle data-disabled:[background-image:var(--pattern-hatch-soft)] data-disabled:font-normal data-disabled:text-neutral-fg-disabled data-disabled:hover:border-neutral-fg-disabled [&_[data-slot=time-input-segment]]:rounded-xs [&_[data-slot=time-input-segment]]:px-0.5 [&_[data-slot=time-input-segment]]:py-0.5 [&_[data-slot=time-input-segment]]:text-center [&_[data-slot=time-input-segment]]:tabular-nums [&_[data-slot=time-input-segment]]:outline-none [&_[data-slot=time-input-segment]]:shadow-none [&_[data-slot=time-input-segment]]:ring-0 [&_[data-slot=time-input-segment][data-type=hour]]:w-[2.6ch] [&_[data-slot=time-input-segment][data-type=minute]]:w-[2.6ch] [&_[data-slot=time-input-segment][data-type=second]]:w-[2.6ch] [&_[data-slot=time-input-segment][data-type=dayPeriod]]:w-[3ch] [&_[data-slot=time-input-segment]:focus]:bg-primary-solid [&_[data-slot=time-input-segment]:focus]:text-primary-on-solid [&_[data-slot=time-input-segment][data-empty]]:text-neutral-fg-muted [&_[data-slot=time-input-segment][data-empty]:focus]:text-primary-on-solid [&_[data-slot=time-input-segment][data-type=literal]]:w-auto [&_[data-slot=time-input-segment][data-type=literal]]:px-0.5 [&_[data-slot=time-input-segment][data-type=literal]]:text-neutral-fg-muted";
</script>

<script lang="ts">
  import { TimeInput as UiTimeInput } from "@ui-sdk/svelte/time-input";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    value = $bindable(),
    locale = "ja-JP",
    hourCycle = 24,
    class: className,
    ...rest
  }: Props<typeof UiTimeInput> = $props();
</script>

<UiTimeInput
  bind:value
  {locale}
  {hourCycle}
  class={cn(BASE_CLASS, className)}
  {...rest}
/>
