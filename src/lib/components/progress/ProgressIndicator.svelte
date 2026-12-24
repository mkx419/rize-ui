<!--
@component
`ProgressIndicator` — 確定値・不確定状態と未到達ハッチングトラックを備えたプログレスバー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/progress
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/feedback-progress--determinate
-->

<script module lang="ts">
  const BASE_CLASS = "h-full bg-primary-solid transition-[width] duration-200 motion-reduce:transition-none data-complete:bg-success-solid";
</script>

<script lang="ts">
  import { ProgressIndicator as UiProgressIndicator } from "@ui-sdk/svelte/progress";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiProgressIndicator> = $props();
</script>

<UiProgressIndicator class={cn(BASE_CLASS, className)} {...rest} />

<style>
  @keyframes -global-rize-indeterminate {
    0% {
      translate: -100% 0;
      width: 40%;
    }
    50% {
      translate: 75% 0;
      width: 60%;
    }
    100% {
      translate: 260% 0;
      width: 40%;
    }
  }

  @layer components {
    :global([data-slot="progress-indicator"][data-indeterminate]) {
      animation: rize-indeterminate 1.4s ease-in-out infinite;
    }

    @media (prefers-reduced-motion: reduce) {
      :global([data-slot="progress-indicator"][data-indeterminate]) {
        animation: none;
        width: 100%;
      }
    }
  }
</style>
