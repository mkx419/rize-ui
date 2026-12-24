<!--
@component
`CommandShortcut` — キーボード主導で検索・アクション実行を行うコマンドパレット。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/command
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-command--palette
-->

<script module lang="ts">
  const BASE_CLASS = "ms-auto font-mono text-caption text-neutral-fg-muted";
</script>

<script lang="ts">
  import { CommandShortcut as UiCommandShortcut } from "@ui-sdk/svelte/command";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiCommandShortcut> = $props();
</script>

<UiCommandShortcut class={cn(BASE_CLASS, className)} {...rest} />
