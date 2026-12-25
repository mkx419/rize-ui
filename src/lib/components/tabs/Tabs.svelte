<!--
@component
`Tabs` — 下線型（underline）とピル型（pill）を切り替えられるタブコンポーネント。

- Category: Navigation
- UI SDK: https://ui-sdk.dev/docs/svelte/components/tabs
- Docs: https://mkx419.github.io/rize-ui/components/tabs/
-->

<script module lang="ts">
  const BASE_CLASS = "flex w-full flex-col gap-4 data-[orientation=vertical]:flex-row data-[orientation=vertical]:items-start";
</script>

<script lang="ts">
  import { Tabs as UiTabs } from "@ui-sdk/svelte/tabs";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    value = $bindable(),
    class: className,
    ...rest
  }: Props<typeof UiTabs> = $props();
</script>

<UiTabs bind:value class={cn(BASE_CLASS, className)} {...rest} />
