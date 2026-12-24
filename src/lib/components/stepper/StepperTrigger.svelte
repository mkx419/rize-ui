<!--
@component
`StepperTrigger` — 複数ステップの進行・完了状態とパネル切替を管理するステッパー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/stepper
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-stepper--horizontal
-->

<script module lang="ts">
  const BASE_CLASS = "inline-flex shrink-0 cursor-pointer items-center gap-2.5 rounded-xs border border-transparent text-start transition-colors data-disabled:cursor-not-allowed data-disabled:border-dashed data-disabled:border-neutral-fg-disabled data-disabled:bg-neutral-bg-subtle data-disabled:[background-image:var(--pattern-hatch-soft)] data-disabled:px-2 data-disabled:py-1 data-disabled:font-normal data-disabled:text-neutral-fg-disabled";
</script>

<script lang="ts">
  import { StepperTrigger as UiStepperTrigger } from "@ui-sdk/svelte/stepper";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiStepperTrigger> = $props();
</script>

<UiStepperTrigger class={cn(BASE_CLASS, className)} {...rest} />
