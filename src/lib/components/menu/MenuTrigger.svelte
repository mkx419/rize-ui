<!--
@component
`MenuTrigger` — 項目・チェックボックス・サブメニューに対応するドロップダウンメニュー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/menu
- Docs: https://mkx419.github.io/rize-ui/components/menu/
-->

<script lang="ts">
  import { MenuTrigger as UiMenuTrigger } from "@ui-sdk/svelte/menu";

  import { buttonVariants } from "#lib/components/button/variants.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    variant,
    size,
    class: className,
    render,
    ...rest
  }: Props<typeof UiMenuTrigger, typeof buttonVariants> = $props();
</script>

<UiMenuTrigger
  {render}
  class={render ? className : cn(buttonVariants({ variant, size }), className)}
  {...rest}
/>
