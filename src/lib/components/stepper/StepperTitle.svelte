<!--
@component
`StepperTitle` — 複数ステップの進行・完了状態とパネル切替を管理するステッパー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/stepper
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-stepper--horizontal
-->

<script module lang="ts">
  const BASE_CLASS = "block text-ui font-bold text-neutral-fg data-upcoming:text-neutral-fg-muted";
</script>

<script lang="ts">
  import { StepperTitle as UiStepperTitle } from "@ui-sdk/svelte/stepper";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiStepperTitle> = $props();
</script>

<UiStepperTitle class={cn(BASE_CLASS, className)} {...rest} />
