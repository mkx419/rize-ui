<!--
@component
`StepperTrigger` — 複数ステップの進行・完了状態とパネル切替を管理するステッパー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/stepper
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-stepper--horizontal
-->

<script module lang="ts">
  import { DISABLED_SURFACE } from "#lib/internal/styles.js";

  const BASE_CLASS =
    "inline-flex shrink-0 cursor-pointer items-center gap-2.5 rounded-xs border border-transparent px-2 py-1 " +
    "text-start transition-colors " +
    "data-disabled:cursor-not-allowed " +
    DISABLED_SURFACE;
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
