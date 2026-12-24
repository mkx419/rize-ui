<!--
@component
`CommandItem` — キーボード主導で検索・アクション実行を行うコマンドパレット。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/command
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-command--palette
-->

<script module lang="ts">
  import { DISABLED_INTERACTIVE } from "#lib/internal/styles.js";

  const BASE_CLASS =
    "flex min-h-9 cursor-pointer select-none items-center gap-2.5 rounded-xs border border-transparent px-2.5 py-1.5 " +
    "text-ui text-neutral-fg outline-none transition-colors " +
    "data-highlighted:bg-neutral-bg-subtle " +
    DISABLED_INTERACTIVE;
</script>

<script lang="ts">
  import { CommandItem as UiCommandItem } from "@ui-sdk/svelte/command";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiCommandItem> = $props();
</script>

<UiCommandItem class={cn(BASE_CLASS, className)} {...rest} />
