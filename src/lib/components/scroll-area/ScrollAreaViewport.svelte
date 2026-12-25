<!--
@component
`ScrollAreaViewport` — カスタムスクロールバーを備えたスクロール領域。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/scroll-area
- Docs: https://mkx419.github.io/rize-ui/components/scroll-area/
-->

<script module lang="ts">
  const BASE_CLASS = "size-full overflow-auto rounded-[inherit] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";
</script>

<script lang="ts">
  import { ScrollAreaViewport as UiScrollAreaViewport } from "@ui-sdk/svelte/scroll-area";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiScrollAreaViewport> = $props();
</script>

<UiScrollAreaViewport class={cn(BASE_CLASS, className)} {...rest} />
