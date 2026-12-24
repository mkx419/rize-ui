<!--
@component
`CommandInput` — キーボード主導で検索・アクション実行を行うコマンドパレット。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/command
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-command--palette
-->

<script module lang="ts">
  const BASE_CLASS = "min-w-0 flex-1 bg-transparent py-2.5 text-ui text-neutral-fg outline-none shadow-none ring-0 placeholder:text-neutral-fg-muted";
</script>

<script lang="ts">
  import Search from "@lucide/svelte/icons/search";
  import { CommandInput as UiCommandInput } from "@ui-sdk/svelte/command";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiCommandInput> = $props();
</script>

<div class="flex items-center gap-2 border-b border-neutral-border px-3">
  <Search aria-hidden="true" class="size-4 shrink-0 text-neutral-fg-muted" />
  <UiCommandInput class={cn(BASE_CLASS, className)} {...rest} />
</div>
