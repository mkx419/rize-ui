<!--
@component
`ToolbarSeparator` — ボタンやメニューを単一タブストップと矢印キー移動でまとめるツールバー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/toolbar
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/actions-toolbar--horizontal
-->

<script module lang="ts">
  const BASE_CLASS = "mx-1 h-5 w-px bg-neutral-border data-[orientation=horizontal]:mx-0 data-[orientation=horizontal]:my-1 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full";
</script>

<script lang="ts">
  import { ToolbarSeparator as UiToolbarSeparator } from "@ui-sdk/svelte/toolbar";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiToolbarSeparator> = $props();
</script>

<UiToolbarSeparator class={cn(BASE_CLASS, className)} {...rest} />
