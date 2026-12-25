<!--
@component
`MenuItem` — 項目・チェックボックス・サブメニューに対応するドロップダウンメニュー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/menu
- Docs: https://mkx419.github.io/rize-ui/components/menu/
-->

<script module lang="ts">
  import { DISABLED_INTERACTIVE } from "#lib/internal/styles.js";
  import { tv } from "#lib/utils.js";

  const menuItem = /* @__PURE__ */ tv({
    base: [
      "flex min-h-9 w-full cursor-pointer select-none items-center justify-between gap-3 rounded-xs border border-transparent px-2.5 py-1.5 text-ui outline-none transition-colors",
      DISABLED_INTERACTIVE,
    ],
    variants: {
      /** メニュー項目の意味カラー。削除などの破壊的操作には danger を使います。 */
      color: {
        neutral: "text-neutral-fg data-highlighted:bg-neutral-bg-subtle",
        danger: "text-danger-fg data-highlighted:bg-danger-bg",
      },
    },
    defaultVariants: {
      color: "neutral",
    },
  });
</script>

<script lang="ts">
  import { MenuItem as UiMenuItem } from "@ui-sdk/svelte/menu";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    color,
    class: className,
    ...rest
  }: Props<typeof UiMenuItem, typeof menuItem> = $props();
</script>

<UiMenuItem class={cn(menuItem({ color }), className)} {...rest} />
