<!--
@component
`StepperList` — 複数ステップの進行・完了状態とパネル切替を管理するステッパー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/stepper
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-stepper--horizontal
-->

<script module lang="ts">
  const BASE_CLASS = "flex w-full items-center gap-2 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-start";
</script>

<script lang="ts">
  import { StepperList as UiStepperList } from "@ui-sdk/svelte/stepper";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiStepperList> = $props();
</script>

<UiStepperList class={cn(BASE_CLASS, className)} {...rest} />
