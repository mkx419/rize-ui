<!--
@component
`Button` — アクション実行用のボタンコンポーネント。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/button
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/actions-button--playground
-->

<script lang="ts">
  import { Button as UiButton } from "@ui-sdk/svelte/button";
  import { onMount } from "svelte";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";
  import { buttonVariants } from "./variants.js";

  let {
    variant,
    color,
    size,
    class: className,
    ...rest
  }: Props<typeof UiButton, typeof buttonVariants> = $props();

  onMount(() => {
    if (variant === "solid" && color === "neutral") {
      console.warn(
        "Not supported variant='solid' and color='neutral'. " +
          "Please use variant='subtle' or 'outline' instead.",
      );
    }
  });
</script>

<UiButton
  class={cn(buttonVariants({ variant, color, size }), className)}
  {...rest}
/>

<style>
  @layer components {
    :global([data-slot="button"]:not([data-pending]) [data-show="pending"]),
    :global([data-slot="button"][data-pending] [data-show="idle"]) {
      display: none;
    }
  }
</style>
