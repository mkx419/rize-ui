<!--
@component
`Field` — ラベル・補足文・エラー表示をフォーム入力へ関連付けるフィールド。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/field
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/forms-field--default
-->

<script module lang="ts">
  import { tv } from "#lib/utils.js";

  const field = /* @__PURE__ */ tv({
    base: "flex min-w-0",
    variants: {
      orientation: {
        vertical: "flex-col gap-1.5",
        horizontal: "flex-row items-start gap-2.5",
      },
    },
    defaultVariants: {
      orientation: "vertical",
    },
  });
</script>

<script lang="ts">
  import { Field as UiField } from "@ui-sdk/svelte/field";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    orientation,
    class: className,
    ...rest
  }: Props<typeof UiField, typeof field> = $props();
</script>

<UiField class={cn(field({ orientation }), className)} {...rest} />
