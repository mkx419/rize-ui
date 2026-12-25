<!--
@component
`ScrollArea` — ネイティブスクロールにカスタムスクロールバーを組み合わせたスクロール領域。

- Category: Layout
- UI SDK: https://ui-sdk.dev/docs/svelte/components/scroll-area
- Docs: https://mkx419.github.io/rize-ui/components/scroll-area/
-->

<script module lang="ts">
  const BASE_CLASS = "relative overflow-hidden";
</script>

<script lang="ts">
  import { ScrollArea as UiScrollArea } from "@ui-sdk/svelte/scroll-area";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiScrollArea> = $props();
</script>

<UiScrollArea class={cn(BASE_CLASS, className)} {...rest} />
