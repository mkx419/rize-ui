<!--
@component
`StepperPrevious` — 複数ステップの進行・完了状態とパネル切替を管理するステッパー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/stepper
- Docs: https://mkx419.github.io/rize-ui/components/stepper/
-->

<script lang="ts">
  import { StepperPrevious as UiStepperPrevious } from "@ui-sdk/svelte/stepper";

  import { buttonVariants } from "#lib/components/button/variants.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    variant = "secondary",
    size,
    class: className,
    render,
    ...rest
  }: Props<typeof UiStepperPrevious, typeof buttonVariants> = $props();
</script>

<UiStepperPrevious
  {render}
  class={render ? className : cn(buttonVariants({ variant, size }), className)}
  {...rest}
/>
