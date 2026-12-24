<!--
@component
`CommandEmpty` — キーボード主導で検索・アクション実行を行うコマンドパレット。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/command
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-command--palette
-->

<script module lang="ts">
  const BASE_CLASS = "text-center text-ui text-neutral-fg-muted data-empty:px-4 data-empty:py-8";
</script>

<script lang="ts">
  import { CommandEmpty as UiCommandEmpty } from "@ui-sdk/svelte/command";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiCommandEmpty> = $props();
</script>

<UiCommandEmpty class={cn(BASE_CLASS, className)} {...rest} />
