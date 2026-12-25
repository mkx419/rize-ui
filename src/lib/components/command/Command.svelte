<!--
@component
`Command` — キーボード主導で検索・アクション実行を行えるコマンドパレット。

- Category: Overlays
- UI SDK: https://ui-sdk.dev/docs/svelte/components/command
- Docs: https://mkx419.github.io/rize-ui/components/command/
-->

<script module lang="ts">
  const BASE_CLASS = "flex w-full flex-col overflow-hidden rounded-sm border border-neutral-border-strong bg-neutral-bg-elevated text-neutral-fg";
</script>

<script lang="ts">
  import { Command as UiCommand } from "@ui-sdk/svelte/command";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    query = $bindable(),
    class: className,
    ...rest
  }: Props<typeof UiCommand> = $props();
</script>

<UiCommand bind:query class={cn(BASE_CLASS, className)} {...rest} />
