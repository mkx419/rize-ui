<!--
@component
`Separator` — 水平・垂直の 1px 区切り線（アクセシビリティ属性対応）。

- Category: Layout
- UI SDK: https://ui-sdk.dev/docs/svelte/components/separator
- Docs: https://mkx419.github.io/rize-ui/components/separator/
-->

<script module lang="ts">
  const BASE_CLASS = "shrink-0 bg-neutral-border data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch";
</script>

<script lang="ts">
  import { Separator as UiSeparator } from "@ui-sdk/svelte/separator";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiSeparator> = $props();
</script>

<UiSeparator class={cn(BASE_CLASS, className)} {...rest} />
