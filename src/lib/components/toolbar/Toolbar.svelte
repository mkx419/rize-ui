<!--
@component
`Toolbar` — ボタン・トグル・メニューを単一タブストップと矢印キー移動でまとめるツールバー。

- Category: Actions
- UI SDK: https://ui-sdk.dev/docs/svelte/components/toolbar
- Docs: https://mkx419.github.io/rize-ui/components/toolbar/
-->

<script module lang="ts">
  const BASE_CLASS = "inline-flex flex-wrap items-center gap-1 rounded-sm border border-neutral-border bg-neutral-bg-elevated p-1 data-[orientation=vertical]:flex-col";
</script>

<script lang="ts">
  import { Toolbar as UiToolbar } from "@ui-sdk/svelte/toolbar";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiToolbar> = $props();
</script>

<UiToolbar class={cn(BASE_CLASS, className)} {...rest} />
