<!--
@component
`TabsPanel` — 関連パネルを切り替えるタブコンポーネント。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/tabs
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-tabs--underline
-->

<script module lang="ts">
  const BASE_CLASS = "min-w-0 flex-1 text-body text-neutral-fg";
</script>

<script lang="ts">
  import { TabsPanel as UiTabsPanel } from "@ui-sdk/svelte/tabs";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiTabsPanel> = $props();
</script>

<UiTabsPanel class={cn(BASE_CLASS, className)} {...rest} />
