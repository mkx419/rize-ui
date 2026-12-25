<!--
@component
`CheckboxGroup` — 単体・グループ選択と不確定状態に対応するチェックボックス。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/checkbox
- Docs: https://mkx419.github.io/rize-ui/components/checkbox/
-->

<script module lang="ts">
  import { tv } from "#lib/utils.js";

  const checkboxGroup = /* @__PURE__ */ tv({
    base: "flex gap-3",
    variants: {
      /** 項目の並び方向。 */
      orientation: {
        vertical: "flex-col",
        horizontal: "flex-row flex-wrap items-center gap-5",
      },
    },
    defaultVariants: {
      orientation: "vertical",
    },
  });
</script>

<script lang="ts">
  import { CheckboxGroup as UiCheckboxGroup } from "@ui-sdk/svelte/checkbox";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    value = $bindable(),
    orientation,
    class: className,
    ...rest
  }: Props<typeof UiCheckboxGroup, typeof checkboxGroup> = $props();
</script>

<UiCheckboxGroup
  bind:value
  class={cn(checkboxGroup({ orientation }), className)}
  {...rest}
/>
