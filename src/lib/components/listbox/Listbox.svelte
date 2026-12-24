<!--
@component
`Listbox` — インライン表示のままキーボードで単一・複数選択できるリストボックス。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/listbox
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-listbox--single
-->

<script module lang="ts">
  const BASE_CLASS =
    "flex flex-col gap-1 rounded-sm border border-neutral-border bg-neutral-bg-elevated p-1.5 text-neutral-fg [&_[role=group]]:flex [&_[role=group]]:flex-col [&_[role=group]]:gap-1";
</script>

<script lang="ts">
  import { Listbox as UiListbox } from "@ui-sdk/svelte/listbox";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    value = $bindable(),
    class: className,
    ...rest
  }: Props<typeof UiListbox> = $props();
</script>

<UiListbox bind:value class={cn(BASE_CLASS, className)} {...rest} />
