<!--
@component
`Button` — Primary / Secondary / Ghost の 3 段階の強調度と、破壊的操作用の Danger / Danger Outline を備えたボタン。

- Category: Actions
- UI SDK: https://ui-sdk.dev/docs/svelte/components/button
- Docs: https://mkx419.github.io/rize-ui/components/button/
-->

<script lang="ts">
  import { Button as UiButton } from "@ui-sdk/svelte/button";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";
  import { buttonVariants } from "./variants.js";

  let {
    variant,
    size,
    class: className,
    ...rest
  }: Props<typeof UiButton, typeof buttonVariants> = $props();
</script>

<UiButton class={cn(buttonVariants({ variant, size }), className)} {...rest} />

<style>
  @layer utilities {
    :global([data-slot="button"]:not([data-pending]) [data-show="pending"]),
    :global([data-slot="button"][data-pending] [data-show="idle"]) {
      display: none;
    }
  }
</style>
