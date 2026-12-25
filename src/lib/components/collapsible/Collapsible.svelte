<!--
@component
`Collapsible` — 単一セクションを開閉するコラプシブルパネル。

- Category: Layout
- UI SDK: https://ui-sdk.dev/docs/svelte/components/collapsible
- Docs: https://mkx419.github.io/rize-ui/components/collapsible/
-->

<script module lang="ts">
  const BASE_CLASS = "flex flex-col";
</script>

<script lang="ts">
  import { Collapsible as UiCollapsible } from "@ui-sdk/svelte/collapsible";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    open = $bindable(),
    class: className,
    ...rest
  }: Props<typeof UiCollapsible> = $props();
</script>

<UiCollapsible bind:open class={cn(BASE_CLASS, className)} {...rest} />
