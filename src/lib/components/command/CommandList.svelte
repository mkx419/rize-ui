<!--
@component
`CommandList` — キーボード主導で検索・アクション実行を行うコマンドパレット。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/command
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-command--palette
-->

<script module lang="ts">
  const BASE_CLASS =
    "flex max-h-72 flex-col gap-1 overflow-y-auto p-1.5 [&_[role=group]]:flex [&_[role=group]]:flex-col [&_[role=group]]:gap-1";
</script>

<script lang="ts">
  import { CommandList as UiCommandList } from "@ui-sdk/svelte/command";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiCommandList> = $props();
</script>

<UiCommandList class={cn(BASE_CLASS, className)} {...rest} />
