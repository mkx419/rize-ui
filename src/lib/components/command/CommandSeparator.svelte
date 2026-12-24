<!--
@component
`CommandSeparator` — キーボード主導で検索・アクション実行を行うコマンドパレット。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/command
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-command--palette
-->

<script lang="ts">
  import { CommandSeparator as UiCommandSeparator } from "@ui-sdk/svelte/command";

  import { POPUP_SEPARATOR } from "#lib/internal/styles.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    class: className,
    ...rest
  }: Props<typeof UiCommandSeparator> = $props();
</script>

<UiCommandSeparator class={cn(POPUP_SEPARATOR, className)} {...rest} />
