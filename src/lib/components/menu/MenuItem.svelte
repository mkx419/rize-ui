<!--
@component
`MenuItem` — 項目・チェックボックス・サブメニューに対応するドロップダウンメニュー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/menu
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-menu--default
-->

<script module lang="ts">
  import { tv } from "#lib/utils.js";

  const menuItem = /* @__PURE__ */ tv({
    base: [
      "flex min-h-9 w-full cursor-pointer select-none items-center justify-between gap-3 rounded-xs border border-transparent px-2.5 py-1.5 text-ui outline-none transition-colors",
      "data-disabled:pointer-events-none data-disabled:border-dashed data-disabled:border-neutral-fg-disabled data-disabled:bg-neutral-bg-subtle data-disabled:[background-image:var(--pattern-hatch-soft)] data-disabled:font-normal data-disabled:text-neutral-fg-disabled",
    ],
    variants: {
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
