<!--
@component
`Menubar` — 複数メニューを水平に連結し矢印キーで横断できるメニューバー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/menubar
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-menubar--application-menu
-->

<script module lang="ts">
  const BASE_CLASS = "inline-flex items-center gap-1 rounded-sm border border-neutral-border bg-neutral-bg-elevated p-1";
</script>

<script lang="ts">
  import { Menubar as UiMenubar } from "@ui-sdk/svelte/menubar";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiMenubar> = $props();
</script>

<UiMenubar class={cn(BASE_CLASS, className)} {...rest} />
