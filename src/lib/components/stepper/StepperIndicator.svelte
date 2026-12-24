<!--
@component
`StepperIndicator` — 複数ステップの進行・完了状態とパネル切替を管理するステッパー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/stepper
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-stepper--horizontal
-->

<script module lang="ts">
  const BASE_CLASS =
    "inline-flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-neutral-border-strong bg-neutral-bg " +
    "font-mono text-caption font-bold text-neutral-fg-muted transition-colors " +
    "data-current:border-primary-solid data-current:bg-primary-solid data-current:text-primary-on-solid " +
    "data-complete:border-success-solid data-complete:bg-success-solid data-complete:text-success-on-solid";
</script>

<script lang="ts">
  import Check from "@lucide/svelte/icons/check";
  import { StepperIndicator as UiStepperIndicator } from "@ui-sdk/svelte/stepper";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiStepperIndicator> = $props();
</script>

<UiStepperIndicator class={cn(BASE_CLASS, className)} {...rest}>
  {#snippet children(state)}
    {#if state.status === "complete"}
      <Check aria-hidden="true" class="size-4 stroke-[2.5]" />
    {:else if userChildren}
      {@render userChildren(state)}
    {/if}
  {/snippet}
</UiStepperIndicator>
