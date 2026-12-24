<!--
@component
`DrawerTitle` — 画面の上下左右から引き出すフラットなサイドシート／ドロワー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/drawer
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-drawer--right
-->

<script module lang="ts">
  import { MODAL_TITLE } from "#lib/internal/styles.js";

  const BASE_CLASS = MODAL_TITLE;
</script>

<script lang="ts">
  import { DrawerTitle as UiDrawerTitle } from "@ui-sdk/svelte/drawer";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiDrawerTitle> = $props();
</script>

<UiDrawerTitle class={cn(BASE_CLASS, className)} {...rest} />
