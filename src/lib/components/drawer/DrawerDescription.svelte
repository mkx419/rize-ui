<!--
@component
`DrawerDescription` — 画面の上下左右から引き出すフラットなサイドシート／ドロワー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/drawer
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-drawer--right
-->

<script module lang="ts">
  import { MODAL_DESCRIPTION } from "#lib/internal/styles.js";

  const BASE_CLASS = MODAL_DESCRIPTION;
</script>

<script lang="ts">
  import { DrawerDescription as UiDrawerDescription } from "@ui-sdk/svelte/drawer";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiDrawerDescription> = $props();
</script>

<UiDrawerDescription class={cn(BASE_CLASS, className)} {...rest} />
