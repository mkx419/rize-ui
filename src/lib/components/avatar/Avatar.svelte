<!--
@component
`Avatar` — 画像とフォールバック表示を切り替えるプロフィール用アバター。

- Category: Data Display
- UI SDK: https://ui-sdk.dev/docs/svelte/components/avatar
- Docs: https://mkx419.github.io/rize-ui/components/avatar/
-->

<script module lang="ts">
  import { tv } from "#lib/utils.js";

  const avatar = /* @__PURE__ */ tv({
    base: "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-neutral-border bg-neutral-bg-subtle align-middle",
    variants: {
      /** アバターの直径と文字サイズ。 */
      size: {
        lg: "size-12 text-body",
        md: "size-10 text-ui",
        sm: "size-8 text-caption",
      },
    },
    defaultVariants: {
      size: "md",
    },
  });
</script>

<script lang="ts">
  import { Avatar as UiAvatar } from "@ui-sdk/svelte/avatar";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    size,
    class: className,
    ...rest
  }: Props<typeof UiAvatar, typeof avatar> = $props();
</script>

<UiAvatar class={cn(avatar({ size }), className)} {...rest} />
