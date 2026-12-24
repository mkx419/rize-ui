<!--
@component
`ToolbarButton` — ボタンやメニューを単一タブストップと矢印キー移動でまとめるツールバー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/toolbar
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/actions-toolbar--horizontal
-->

<script lang="ts">
  import { ToolbarButton as UiToolbarButton } from "@ui-sdk/svelte/toolbar";

  import { buttonVariants } from "#lib/components/button/variants.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    variant = "text",
    color = "neutral",
    size = "sm",
    class: className,
    render,
    ...rest
  }: Props<typeof UiToolbarButton, typeof buttonVariants> = $props();
</script>

<UiToolbarButton
  {render}
  class={render ? className : cn(buttonVariants({ variant, color, size }), className)}
  {...rest}
/>
